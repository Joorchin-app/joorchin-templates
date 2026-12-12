// Signed-out contact form. Add {"plugins":["forms"]} to joorchin/plugins.json.
import { useState } from "react";
import { submitContactMessage } from "@/api/plugins/forms";

export default function Contact() {
  const [state, setState] = useState({ status: "idle", message: "" });
  /** @param {import("react").FormEvent<HTMLFormElement>} event */
  async function onSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState({ status: "sending", message: "" });
    try {
      await submitContactMessage({ name: String(form.get("name")), phone: String(form.get("phone")), message: String(form.get("message")) });
      setState({ status: "sent", message: "پیام شما ارسال شد." });
    } catch (error) {
      // Never show success after a failure and never store the message locally instead.
      setState({ status: "error", message: error instanceof Error ? error.message : "ارسال نشد" });
    }
  }
  return (
    <form onSubmit={onSubmit}>
      <input name="name" required />
      <input name="phone" required />
      <textarea name="message" required />
      <button disabled={state.status === "sending"}>ارسال</button>
      {state.message && <p role="status">{state.message}</p>}
    </form>
  );
}
