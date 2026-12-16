import seed from "../../joorchin/seed.json";
import { listRows, type Row } from "./entities";
import { getClient } from "./joorchin";

export function addMissingRecords(onlyIfEmpty = false) {
  return populate(seed, listRows, (model, rows) => getClient().entities[model].bulkCreate(rows), onlyIfEmpty);
}

export async function populate(
  records: Record<string, Row[]>,
  read: (model: string) => Promise<Row[]>,
  create: (model: string, rows: Row[]) => Promise<unknown>,
  onlyIfEmpty: boolean,
) {
  // Finish all reads first. A failed or partial read must never trigger initialization.
  const groups = await Promise.all(Object.entries(records).map(async ([model, rows]) =>
    ({ model, rows, existing: await read(model) }),
  ));
  if (onlyIfEmpty && groups.some(group => group.existing.length)) return 0;

  let created = 0;
  for (const { model, rows, existing } of groups) {
    const missing = missingRecords(rows, existing);
    if (!missing.length) continue;
    await create(model, missing);
    created += missing.length;
  }
  return created;
}

// Never replace a staff edit. Unique indexes also protect simultaneous imports.
export function missingRecords(rows: Row[], existing: Row[]) {
  const identity = (row: Row) => row.slug ?? row.key;
  const keys = new Set(existing.map(identity));
  return rows.filter(row => !keys.has(identity(row)));
}
