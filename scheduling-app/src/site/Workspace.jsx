import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  createEntity,
  listEntities,
  updateEntity,
  deleteEntity,
  APP_ID
} from "@/api/joorchin";
import Chrome, { useLanguage } from "./Chrome";
import {
  text,
  words,
  money,
  number,
  displayDate,
  localDay,
  streak,
  validateRecord,
  hasDependents,
  financeSummary,
  csv,
} from "./shared";
import { loadWorkspace, writeRecord } from "./persistence";
import config from "./config.json";
const empty = () => Object.fromEntries(config.models.map((m) => [m.name, []]));
const seed = () =>
  Object.fromEntries(
    config.models.map((m) => [
      m.name,
      m.rows.map((r, i) => ({ ...r, _id: `demo-${m.name}-${i + 1}` })),
    ]),
  );
const api = { create: createEntity, update: updateEntity };
const listByModel = {
  service: () => listEntities("service"),
  slot: () => listEntities("slot"),
  appointment: () => listEntities("appointment"),
};
export default function Workspace() {
  const [lang, setLang] = useLanguage(),
    t = words[lang];
  const [data, setData] = useState(seed),
    [live, setLive] = useState(false),
    [ready, setReady] = useState(true),
    [pending, setPending] = useState(false),
    [message, setMessage] = useState("");
  const [active, setActive] = useState(config.models[0].name),
    [query, setQuery] = useState(""),
    [editing, setEditing] = useState(null),
    [values, setValues] = useState({}),
    [parent, setParent] = useState("all");
  const configured = Boolean(APP_ID?.trim()),
    model = config.models.find((m) => m.name === active);
  function shown(value, row) {
    return !live && row?._id?.startsWith("demo-") && lang === "fa"
      ? config.demoFa[value] || String(value ?? "")
      : String(value ?? "");
  }
  function fieldValue(field, row) {
    const value = row[field.key];
    if (field.type.startsWith("ref:")) {
      const ref = data[field.type.slice(4)].find((r) => r._id === value);
      return ref ? shown(ref.title, ref) : "—";
    }
    if (field.choices)
      return text(field.choices.find((c) => c.en === value) || value, lang);
    if (field.type === "date") return displayDate(value, lang);
    if (field.type === "number")
      return field.key === "amount" ? money(value, lang) : number(value, lang);
    return shown(value, row);
  }
  function notifyDemo() {
    setMessage("demoSaved");
  }
  async function load() {
    if (!configured || pending) return;
    setPending(true);
    setLive(true);
    setReady(false);
    setData(empty());
    setEditing(null);
    setMessage("");
    setParent("all");
    try {
      setData(
        await loadWorkspace(
          (name) => listByModel[name](),
          APP_ID,
          config.models,
        ),
      );
      setReady(true);
    } catch {
      setMessage("error");
    } finally {
      setPending(false);
    }
  }
  function demo() {
    if (pending) return;
    setLive(false);
    setReady(true);
    setData(seed());
    setEditing(null);
    setMessage("");
    setParent("all");
  }
  function start(row = null) {
    setValues(
      row
        ? Object.fromEntries(model.fields.map((f) => [f.key, row[f.key] ?? ""]))
        : Object.fromEntries(
            model.fields.map((f) => [
              f.key,
              f.choices?.[0].en ?? (f.type === "date" ? localDay() : ""),
            ]),
          ),
    );
    setEditing(row ? row._id : "new");
    setMessage("");
  }
  async function persist(modelName, id, payload) {
    if (live) {
      const row = await writeRecord(
        api,
        APP_ID,
        modelName,
        id,
        { ...payload, language: lang },
      );
      setData((current) => ({
        ...current,
        [modelName]: id
          ? current[modelName].map((r) => (r._id === id ? { ...r, ...row } : r))
          : [...current[modelName], row],
      }));
      setMessage("saved");
    } else {
      setData((current) => ({
        ...current,
        [modelName]: id
          ? current[modelName].map((r) =>
              r._id === id ? { ...r, ...payload } : r,
            )
          : [
              ...current[modelName],
              {
                ...payload,
                language: lang,
                _id: `local-${crypto.randomUUID()}`,
              },
            ],
      }));
      notifyDemo();
    }
  }
  async function submit(event) {
    event.preventDefault();
    if (pending || !ready) return;
    setMessage("");
    let payload;
    try {
      payload = validateRecord(
        model,
        values,
        data,
        editing === "new" ? undefined : editing,
      );
    } catch {
      setMessage("invalidRecord");
      return;
    }
    setPending(true);
    try {
      await persist(active, editing === "new" ? undefined : editing, payload);
      setEditing(null);
    } catch {
      setMessage("error");
    } finally {
      setPending(false);
    }
  }
  async function remove(row) {
    if (pending || !ready) return;
    if (hasDependents(config.models, data, active, row._id)) {
      setMessage("dependent");
      return;
    }
    if (!window.confirm(t.confirm)) return;
    setPending(true);
    try {
      if (live) await deleteEntity(active, row._id);
      setData((current) => ({
        ...current,
        [active]: current[active].filter((r) => r._id !== row._id),
      }));
      setMessage(live ? "saved" : "demoSaved");
    } catch {
      setMessage("error");
    } finally {
      setPending(false);
    }
  }
  async function checkin(habit) {
    if (pending || !ready) return;
    const date = localDay();
    if (data.checkin.some((r) => r.habitId === habit._id && r.date === date))
      return;
    setPending(true);
    try {
      await persist("checkin", undefined, {
        title: lang === "fa" ? "ثبت روزانه" : "Daily check-in",
        habitId: habit._id,
        date,
      });
    } catch {
      setMessage("error");
    } finally {
      setPending(false);
    }
  }
  async function move(card, columnId) {
    if (pending || !ready) return;
    setPending(true);
    try {
      await persist("card", card._id, {
        title: card.title,
        columnId,
        assignee: card.assignee,
        note: card.note,
      });
    } catch {
      setMessage("error");
    } finally {
      setPending(false);
    }
  }
  function download() {
    const blob = new Blob(["\uFEFF" + csv(data[active], model.fields)], {
        type: "text/csv;charset=utf-8",
      }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = `${active}-${live ? "live" : "demo"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  const refFilter = model.fields.find((f) => f.type.startsWith("ref:"));
  const rows = data[active].filter(
    (row) =>
      (parent === "all" || !refFilter || row[refFilter.key] === parent) &&
      model.fields.some((f) =>
        fieldValue(f, row)
          .toLocaleLowerCase()
          .includes(query.toLocaleLowerCase().trim()),
      ),
  );
  const summary = config.mode === "finance" ? financeSummary(data) : null;
  const duplicates =
    config.mode === "schedule" &&
    data.appointment.some(
      (r, i, all) =>
        r.status !== "Cancelled" &&
        all.some(
          (other, j) =>
            i !== j &&
            other.slotId === r.slotId &&
            other.status !== "Cancelled",
        ),
    );
  return (
    <Chrome lang={lang} setLang={setLang} workspace>
      <main id="main">
        <section className="workspace-heading">
          <div>
            <span className="eyebrow">{live ? t.live : t.demo}</span>
            <h1>{text(config.title, lang)}</h1>
            <p className="lead">{text(config.intro, lang)}</p>
          </div>
          <div className="card-actions">
            <Button variant="outline" disabled={pending} onClick={demo}>
              {t.demo}
            </Button>
            <Button disabled={!configured || pending} onClick={load}>
              {live ? t.refresh : t.live}
            </Button>
          </div>
        </section>
        <p className="notice">{live ? t.private : t.session}</p>
        {!configured && <p className="notice">{t.setup}</p>}
        {live && <p>{t.recordLimit}</p>}
        {summary && (
          <section className="metrics">
            {["outstanding", "expenses", "overdue"].map((key) => (
              <div key={key}>
                <span>{t[key]}</span>
                <strong>
                  {key === "overdue"
                    ? number(summary[key], lang)
                    : money(summary[key], lang)}
                </strong>
              </div>
            ))}
          </section>
        )}
        {config.mode === "inventory" && (
          <p className="notice">
            {t.low}:{" "}
            {number(
              data.item.filter((r) => r.quantity <= r.threshold).length,
              lang,
            )}
          </p>
        )}
        {config.mode === "schedule" && (
          <p className="notice">{duplicates ? t.conflicts : t.noConflicts}</p>
        )}
        <section className="workspace-body">
          <aside className="tabs" aria-label={t.view}>
            {config.models.map((m) => (
              <Button
                variant={active === m.name ? "default" : "outline"}
                key={m.name}
                aria-pressed={active === m.name}
                disabled={pending}
                onClick={() => {
                  setActive(m.name);
                  setEditing(null);
                  setQuery("");
                  setParent("all");
                }}
              >
                {text(m.label, lang)}{" "}
                <span>{number(data[m.name].length, lang)}</span>
              </Button>
            ))}
          </aside>
          <div className="records">
            <div className="section-heading">
              <h2>{text(model.label, lang)}</h2>
              <div className="card-actions">
                <Button
                  variant="outline"
                  disabled={!ready || pending}
                  onClick={download}
                >
                  {t.export}
                </Button>
                <Button disabled={!ready || pending} onClick={() => start()}>
                  {t.add}
                </Button>
              </div>
            </div>
            <div className="toolbar">
              <label>
                {t.search}
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              {refFilter && (
                <label>
                  {text(refFilter.label, lang)}
                  <select
                    value={parent}
                    onChange={(e) => setParent(e.target.value)}
                  >
                    <option value="all">{t.all}</option>
                    {data[refFilter.type.slice(4)].map((r) => (
                      <option key={r._id} value={r._id}>
                        {shown(r.title, r)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
            <p role="status" aria-live="polite">
              {pending ? t.loading : t[message] || message}
            </p>
            {editing !== null && (
              <form className="editor" onSubmit={submit}>
                <h3>{editing === "new" ? t.add : t.edit}</h3>
                {model.fields.map((field) => (
                  <label key={field.key}>
                    {text(field.label, lang)}
                    {field.type === "textarea" ? (
                      <textarea
                        required
                        maxLength={8000}
                        rows={5}
                        value={values[field.key] ?? ""}
                        onChange={(e) =>
                          setValues({ ...values, [field.key]: e.target.value })
                        }
                      />
                    ) : field.type.startsWith("ref:") || field.choices ? (
                      <select
                        required
                        value={values[field.key] ?? ""}
                        onChange={(e) =>
                          setValues({ ...values, [field.key]: e.target.value })
                        }
                      >
                        <option value="">—</option>
                        {field.choices
                          ? field.choices.map((c) => (
                              <option key={c.en} value={c.en}>
                                {text(c, lang)}
                              </option>
                            ))
                          : data[field.type.slice(4)].map((row) => (
                              <option key={row._id} value={row._id}>
                                {shown(row.title, row)}
                              </option>
                            ))}
                      </select>
                    ) : (
                      <input
                        required
                        type={field.type}
                        min={field.type === "number" ? 0 : undefined}
                        step={field.key === "amount" ? "0.01" : 1}
                        maxLength={254}
                        value={values[field.key] ?? ""}
                        onChange={(e) =>
                          setValues({ ...values, [field.key]: e.target.value })
                        }
                      />
                    )}
                  </label>
                ))}
                <div className="card-actions">
                  <Button type="submit" disabled={pending}>
                    {t.save}
                  </Button>
                  <Button
                    variant="outline"
                    type="button"
                    disabled={pending}
                    onClick={() => setEditing(null)}
                  >
                    {t.cancel}
                  </Button>
                </div>
              </form>
            )}
            {config.mode === "kanban" && active === "card" ? (
              <div className="kanban">
                {data.column.map((column) => (
                  <section key={column._id}>
                    <h3>{shown(column.title, column)}</h3>
                    <small>
                      {shown(
                        data.board.find((b) => b._id === column.boardId)?.title,
                        data.board.find((b) => b._id === column.boardId),
                      )}
                    </small>
                    {rows
                      .filter((r) => r.columnId === column._id)
                      .map((row) => (
                        <article className="record-card" key={row._id}>
                          <h4>{shown(row.title, row)}</h4>
                          <p>{shown(row.assignee, row)}</p>
                          <p>{shown(row.note, row)}</p>
                          <label>
                            {text(config.models[1].label, lang)}
                            <select
                              value={row.columnId}
                              disabled={pending}
                              onChange={(e) => move(row, e.target.value)}
                            >
                              {data.column.map((c) => (
                                <option value={c._id} key={c._id}>
                                  {shown(c.title, c)}
                                </option>
                              ))}
                            </select>
                          </label>
                          <div className="card-actions">
                            <Button
                              variant="outline"
                              disabled={pending}
                              onClick={() => start(row)}
                            >
                              {t.edit}
                            </Button>
                            <Button
                              variant="outline"
                              disabled={pending}
                              onClick={() => remove(row)}
                            >
                              {t.delete}
                            </Button>
                          </div>
                        </article>
                      ))}
                  </section>
                ))}
              </div>
            ) : (
              <div
                className={
                  config.mode === "notes" && active === "note"
                    ? "note-grid"
                    : "record-list"
                }
              >
                {rows.map((row) => (
                  <article
                    className={`record-card ${active === "item" && row.quantity <= row.threshold ? "low-stock" : ""}`}
                    key={row._id}
                  >
                    <div className="section-heading">
                      <h3>{shown(row.title, row)}</h3>
                      {active === "item" && row.quantity <= row.threshold && (
                        <span className="badge">{t.low}</span>
                      )}
                    </div>
                    <dl>
                      {model.fields
                        .filter((f) => f.key !== "title")
                        .map((field) => (
                          <div key={field.key}>
                            <dt>{text(field.label, lang)}</dt>
                            <dd>{fieldValue(field, row)}</dd>
                          </div>
                        ))}
                    </dl>
                    {config.mode === "habits" && active === "habit" && (
                      <div className="habit-check">
                        <strong>
                          {number(streak(data.checkin, row._id), lang)}{" "}
                          {t.streak}
                        </strong>
                        <Button
                          disabled={
                            pending ||
                            data.checkin.some(
                              (c) =>
                                c.habitId === row._id && c.date === localDay(),
                            )
                          }
                          onClick={() => checkin(row)}
                        >
                          {t.checkin}
                        </Button>
                      </div>
                    )}
                    <div className="card-actions">
                      <Button
                        variant="outline"
                        disabled={pending}
                        onClick={() => start(row)}
                      >
                        {t.edit}
                      </Button>
                      <Button
                        variant="outline"
                        disabled={pending}
                        onClick={() => remove(row)}
                      >
                        {t.delete}
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            )}
            {!rows.length && !pending && <p className="empty">{t.empty}</p>}
          </div>
        </section>
      </main>
    </Chrome>
  );
}
