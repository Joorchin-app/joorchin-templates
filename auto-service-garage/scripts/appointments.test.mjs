import { test } from "node:test";
import assert from "node:assert/strict";
import {
  appointmentPayload,
  localDay,
  services,
  timeWindows,
  submitAppointment,
} from "../src/lib/appointments.js";
import { readFileSync } from "node:fs";

const now = new Date(2026, 11, 3, 10);
const valid = {
  name: " Example Driver ",
  phone: "+1 614 555 0100",
  vehicle: "Example hatchback 2020",
  service: services[0].id,
  preferredDate: "2026-12-04",
  preferredTime: timeWindows[0],
  note: " Oil change ",
  language: "en",
};
test("payload trims values, whitelists fields and records language", () => {
  const result = appointmentPayload(
    { ...valid, language: "fa", admin: true },
    now,
  );
  assert.equal(result.name, "Example Driver");
  assert.equal(result.note, "Oil change");
  assert.equal(result.language, "fa");
  assert.equal(
    appointmentPayload({ ...valid, phone: "۰۹۱۲۳۴۵۶۷۸۹" }, now).phone,
    "09123456789",
  );
  assert.ok(!("admin" in result));
  assert.equal(localDay(new Date(2026, 0, 2, 23, 59)), "2026-01-02");
});
test("today is allowed; past, malformed and impossible dates are rejected", () => {
  assert.equal(
    appointmentPayload({ ...valid, preferredDate: "2026-12-03" }, now)
      .preferredDate,
    "2026-12-03",
  );
  for (const preferredDate of [
    "2026-12-02",
    "2027-02-29",
    "2026-13-01",
    "",
    "tomorrow",
  ]) {
    assert.throws(
      () => appointmentPayload({ ...valid, preferredDate }, now),
      /dateError/,
    );
  }
});
test("invalid required values, service IDs, windows and language never reach the SDK", async () => {
  let writes = 0;
  for (const patch of [
    { name: " " },
    { phone: "not a number" },
    { vehicle: "x" },
    { service: "anything" },
    { preferredTime: "midnight" },
    { language: "de" },
    { note: "x".repeat(2001) },
  ]) {
    await assert.rejects(
      submitAppointment(
        { ...valid, ...patch },
        {
          appId: "test-fixture",
          now,
          createEntity: async () => {
            writes++;
          },
        },
      ),
      /invalid/,
    );
  }
  assert.equal(writes, 0);
});
test("missing identity disables writes even if submit is invoked programmatically", async () => {
  let writes = 0;
  for (const appId of ["", undefined, "  "])
    await assert.rejects(
      submitAppointment(valid, {
        appId,
        now,
        createEntity: async () => {
          writes++;
        },
      }),
      /unconfigured/,
    );
  assert.equal(writes, 0);
});
test("success waits for SDK persistence; failures propagate with no fallback", async () => {
  let finish;
  let settled = false;
  const calls = [];
  const saving = submitAppointment(valid, {
    appId: "test-fixture",
    now,
    createEntity: (model, payload) => {
      calls.push({ model, payload });
      return new Promise((resolve) => {
        finish = resolve;
      });
    },
  }).then((result) => {
    settled = true;
    return result;
  });
  await Promise.resolve();
  assert.equal(settled, false);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].model, "servicerequest");
  finish({ _id: "server-record" });
  assert.equal((await saving)._id, "server-record");
  await assert.rejects(
    submitAppointment(valid, {
      appId: "test-fixture",
      now,
      createEntity: async () => {
        throw new Error("Permission denied");
      },
    }),
    /Permission denied/,
  );
});
test("canonical model permits public creation only and describes every submitted field bilingually", () => {
  const [model] = JSON.parse(readFileSync("joorchin/models.json", "utf8"));
  assert.equal(model.name, "servicerequest");
  assert.deepEqual(model.schemaDefinition.permissions, {
    create: { public: true },
    read: {},
    update: {},
    delete: {},
  });
  for (const [key, value] of Object.entries(appointmentPayload(valid, now))) {
    const field = model.schemaDefinition.properties[key];
    assert.ok(field, key);
    assert.match(field.label, /[a-z]/i);
    assert.match(field.label, /[\u0600-\u06ff]/);
    assert.ok(value.length <= field.maxLength);
  }
});
