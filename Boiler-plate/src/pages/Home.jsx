import { useState } from "react";
import { createEntity } from "@/api/joorchin";
import { image } from "@/lib/images";

export default function Home() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const configured = Boolean(import.meta.env.VITE_APP_ID);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setPending(true);
    try {
      await createEntity("inquiry", { name: String(values.get("name")), message: String(values.get("message")) });
      setStatus("درخواست ذخیره شد."); form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "ثبت درخواست ناموفق بود.");
    } finally { setPending(false); }
  }
  return <main className="mx-auto max-w-2xl p-8" dir="rtl">
    <h1 className="text-3xl font-bold">قالب بومی جورچین</h1>
    <p className="my-4">این صفحه را با سایت خود جایگزین کنید. فایل‌های اصلی پلتفرم را تغییر ندهید.</p>
    <img src={image("sample")} alt="تصویر نمونه" width={160} height={80} />
    <form className="my-6 grid gap-4" onSubmit={submit}>
      <label>نام <input name="name" required maxLength={120} className="border p-2" /></label>
      <label>پیام <textarea name="message" required maxLength={2000} className="border p-2" /></label>
      <button className="rounded border p-3" disabled={!configured || pending} type="submit">{pending ? "در حال ثبت" : "ثبت درخواست"}</button>
      <p role="status">{status || (!configured ? "برای فعال شدن فرم، سایت را در جورچین وارد کنید." : "")}</p>
    </form>
  </main>;
}
