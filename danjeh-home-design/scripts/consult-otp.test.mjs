import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createConsultFlow } from "../src/site/consult-flow.js";
import { normalizeIranianMobile, toLatinDigits } from "../src/api/auth.js";

const input = { name: "Test", phone: "۰۹۱۲۳۴۵۶۷۸۹", message: "Kitchen", language: "fa", consent: true };
const phone = "+989123456789";

function setup(overrides = {}) {
  const calls = [];
  const writes = [];
  const auth = {
    hasAuthToken: () => false,
    async requestOtp(number) { calls.push(number); return { retryAfterSec: 30 }; },
    async verifyOtp(number, code) {
      assert.equal(number, phone);
      if (code !== "12345") throw Object.assign(new Error(), { status: 400 });
      return { token: "test" };
    },
  };
  let state;
  const flow = createConsultFlow({
    hosted: true, auth, normalizePhone: normalizeIranianMobile,
    async save(data) { writes.push(data); return { id: "request" }; },
    ...overrides,
  }, (next) => { state = next; });
  return { auth, flow, calls, writes, state: () => state };
}

test("consultation records only allow authenticated creation for visitors", () => {
  const models = JSON.parse(readFileSync("joorchin/models.json", "utf8"));
  const model = models.find(({ name }) => name === "consult_request");
  assert.deepEqual(model.schemaDefinition.permissions, {
    create: { authenticated: true }, read: {}, update: {}, delete: {},
  });
});

test("wrong code keeps the draft, double submit and verify produce a single write", async () => {
  const { flow, calls, writes, state } = setup();
  await Promise.all([flow.submit(input), flow.submit(input)]);
  await flow.resend();
  assert.deepEqual(calls, [phone]);
  await flow.verify("00000");
  assert.equal(state().error, "verification.codeError");
  assert.deepEqual(writes, []);
  await Promise.all([flow.verify(toLatinDigits("۱۲٣۴۵")), flow.verify("12345")]);
  assert.deepEqual(writes, [{ ...input, phone }]);
  assert.equal(state().result.id, "request");
});

test("invalid mobile or missing consent sends nothing", async () => {
  const { flow, calls, writes } = setup();
  await flow.submit({ ...input, phone: "123" });
  await flow.submit({ ...input, consent: false });
  assert.deepEqual([calls, writes], [[], []]);
});

test("only a matching customer session skips verification", async () => {
  const { flow, auth, calls, writes } = setup();
  auth.hasAuthToken = () => true;
  auth.me = async () => ({ user: { phoneNumber: "09123456789" } });
  await flow.submit(input);
  assert.deepEqual(calls, []);
  assert.equal(writes.length, 1);
  flow.reset();
  await flow.submit({ ...input, phone: "09123456788" });
  assert.deepEqual(calls, ["+989123456788"]);
  assert.equal(writes.length, 1);
});

test("expired session requests OTP and missing session token never writes", async () => {
  const { flow, auth, calls, writes, state } = setup();
  auth.hasAuthToken = () => true;
  auth.me = async () => { throw Object.assign(new Error(), { status: 401 }); };
  auth.verifyOtp = async () => ({});
  await flow.submit(input);
  await flow.verify("12345");
  assert.deepEqual(calls, [phone]);
  assert.equal(state().error, "verification.sessionError");
  assert.deepEqual(writes, []);
});

test("closing the modal during verification cancels the pending submission", async () => {
  const { flow, writes, state } = setup();
  await flow.submit(input);
  const pending = flow.verify("12345");
  flow.reset();
  await pending;
  assert.equal(state().status, "idle");
  assert.deepEqual(writes, []);
});

test("failed write returns to the form without a success result", async () => {
  const { flow, state } = setup({ async save() { throw new Error("Offline"); } });
  await flow.submit(input);
  await flow.verify("12345");
  assert.deepEqual(state(), { status: "error", error: "contact.error" });
});

test("local preview stays separate from customer login", async () => {
  const { flow, calls, writes } = setup({ hosted: false });
  await flow.submit(input);
  assert.deepEqual(calls, []);
  assert.deepEqual(writes, [input]);
});
