import { image } from "@/lib/images";

export default function Home() {
  return <main className="mx-auto max-w-2xl p-8" dir="rtl">
    <h1 className="text-3xl font-bold">قالب بومی جورچین</h1>
    <p className="my-4">این صفحه را با سایت خود جایگزین کنید. فایل‌های اصلی پلتفرم را تغییر ندهید.</p>
    <img src={image("sample")} alt="تصویر نمونه" width={160} height={80} />
  </main>;
}
