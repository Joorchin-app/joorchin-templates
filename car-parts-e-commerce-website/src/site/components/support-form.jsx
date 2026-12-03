import { useState } from "react";
import { supportPost } from "@/site/lib/api";
const TOPICS = [
  { value: "fitment", label: "\u0622\u06CC\u0627 \u0631\u0648\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC \u0645\u0646 \u0646\u0635\u0628 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F" },
  { value: "order", label: "\u0648\u0636\u0639\u06CC\u062A \u0633\u0641\u0627\u0631\u0634 \u06CC\u0627 \u0627\u0631\u0633\u0627\u0644" },
  { value: "returns", label: "\u0645\u0631\u062C\u0648\u0639\u06CC \u06CC\u0627 \u0645\u0637\u0627\u0644\u0628\u0647\u200C\u06CC \u0636\u0645\u0627\u0646\u062A" },
  { value: "trade", label: "\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u062D\u0633\u0627\u0628 \u062A\u0639\u0627\u0648\u0646\u06CC" },
  { value: "part", label: "\u0642\u0637\u0639\u0647\u200C\u0627\u06CC \u06A9\u0647 \u062F\u0631 \u06A9\u0627\u062A\u0627\u0644\u0648\u06AF \u0646\u06CC\u0633\u062A" },
  { value: "jacks", label: "\u0627\u0646\u062A\u062E\u0627\u0628 \u062C\u06A9 \u0648 \u0628\u0627\u0644\u0627\u0628\u0631 \u0645\u0646\u0627\u0633\u0628" },
  { value: "general", label: "\u0645\u0648\u0636\u0648\u0639 \u062F\u06CC\u06AF\u0631" }
];
function SupportForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    topic: "fitment",
    vehicle: "",
    message: ""
  });
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");
  async function submit(event) {
    event.preventDefault();
    setState("busy");
    try {
      const data = await supportPost(values);
      if (data.ok) {
        setState("done");
        setMessage(data.message ?? "\u067E\u06CC\u0627\u0645 \u0634\u0645\u0627 \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F.");
        setValues({ name: "", email: "", topic: "fitment", vehicle: "", message: "" });
      } else {
        setState("error");
        setMessage(data.error ?? "\u0627\u0631\u0633\u0627\u0644 \u067E\u06CC\u0627\u0645 \u0645\u0645\u06A9\u0646 \u0646\u0634\u062F.");
      }
    } catch {
      setState("error");
      setMessage("\u062E\u0637\u0627\u06CC \u0634\u0628\u06A9\u0647 \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");
    }
  }
  if (state === "done") {
    return <div className="card p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint/15 text-2xl">
          ✅
        </span>
        <h3 className="display mt-4 text-lg text-white">پیام شما دریافت شد</h3>
        <p className="mt-2 text-sm leading-loose text-zinc-400">{message}</p>
        <button type="button" onClick={() => setState("idle")} className="btn-dark mt-6">
          ارسال پیام دیگر
        </button>
      </div>;
  }
  return <form onSubmit={submit} className="card space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="support-name">
            نام
          </label>
          <input
    id="support-name"
    required
    value={values.name}
    onChange={(event) => setValues((v) => ({ ...v, name: event.target.value }))}
    className="field"
  />
        </div>
        <div>
          <label className="label" htmlFor="support-email">
            ایمیل
          </label>
          <input
    id="support-email"
    type="email"
    required
    value={values.email}
    onChange={(event) => setValues((v) => ({ ...v, email: event.target.value }))}
    className="field"
    dir="ltr"
  />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="support-topic">
          موضوع درخواست چیست؟
        </label>
        <select
    id="support-topic"
    value={values.topic}
    onChange={(event) => setValues((v) => ({ ...v, topic: event.target.value }))}
    className="field"
  >
          {TOPICS.map((topic) => <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>)}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="support-vehicle">
          خودرو یا شماره شاسی (اختیاری، پاسخ تطبیق را سریع‌تر می‌کند)
        </label>
        <input
    id="support-vehicle"
    placeholder="گلف GTI مدل ۲۰۱۸، موتور ۲ لیتر TSI"
    value={values.vehicle}
    onChange={(event) => setValues((v) => ({ ...v, vehicle: event.target.value }))}
    className="field"
  />
      </div>

      <div>
        <label className="label" htmlFor="support-message">
          چطور می‌توانیم کمک کنیم؟
        </label>
        <textarea
    id="support-message"
    required
    rows={5}
    value={values.message}
    onChange={(event) => setValues((v) => ({ ...v, message: event.target.value }))}
    className="field"
    placeholder="اگر کد قطعه یا شماره سفارش دارید، همراه بنویسید."
  />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={state === "busy"} className="btn-primary">
          {state === "busy" ? "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644\u2026" : "\u0627\u0631\u0633\u0627\u0644 \u067E\u06CC\u0627\u0645"}
        </button>
        {message ? <span className="text-xs text-accent">{message}</span> : null}
      </div>
    </form>;
}
export {
  SupportForm as default
};
