import { useState, type FormEvent } from "react";
import { appId, configured, getClient } from "@/lib/joorchin";
import { image } from "@/lib/images";

export default function App() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setPending(true);
    setStatus("");
    try {
      await getClient().entities.inquiry.create({
        name: String(values.get("name")), message: String(values.get("message")),
      });
      setStatus("Inquiry saved.");
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not save inquiry.");
    } finally {
      setPending(false);
    }
  }
  return (
    <main style={{ fontFamily: "system-ui", padding: 32, maxWidth: 640 }}>
      <h1>J-T starter</h1>
      <p>Replace this page with your app. Read START_HERE.md first.</p>
      <img src={image("sample")} width={160} height={80} alt="Sample repository image" />
      <p>Joorchin: {configured ? `connected to app ${appId}` : "not configured (VITE_APP_ID missing)"}</p>
      <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
        <label>Name <input name="name" required maxLength={120} /></label>
        <label>Message <textarea name="message" required maxLength={2000} /></label>
        <button type="submit" disabled={!configured || pending}>{pending ? "Saving…" : "Send inquiry"}</button>
        <p role="status">{status || (!configured ? "Import into Joorchin to enable this form." : "")}</p>
      </form>
    </main>
  );
}
