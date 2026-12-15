import { useQueries } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "@/api/plugins/ecommerce";
import { image } from "@/lib/images";
import Chrome, { Breadcrumb, online, outward } from "./Chrome";
import { ProductGrid, Save, useSaved } from "./Store";

export function About() {
  return (
    <Chrome title="داستان آرا">
      <div className="ara-shell ara-section">
        <Breadcrumb title="داستان آرا" />
        <div className="ara-story">
          <img
            src={image("ara-rings", { width: 850, format: "webp" })}
            alt="انگشترهای حجمی در کارزار آرا"
          />
          <div>
            <p className="ara-kicker" lang="en">
              THE HOUSE OF ĀRĀ
            </p>
            <h1>زیور، به زبان شما</h1>
            <p>
              بعضی زیورها برای یک شب انتخاب می‌شوند و سال‌ها می‌مانند. بعضی دیگر
              از همان روز اول بخشی از عادت هر روزهٔ ما می‌شوند.
            </p>
            <p>
              آرا فضایی برای دیدن و انتخاب کردن است: از فرم‌های ساده‌ای که کنار
              همه‌چیز می‌نشینند تا قطعه‌ای که تنها نقطهٔ درخشان یک ترکیب است.
            </p>
            <Link className="ara-text-link" to="/collections">
              کشف مجموعه‌ها {outward}
            </Link>
          </div>
        </div>
      </div>
    </Chrome>
  );
}
const guides = {
  faq: [
    "پرسش‌های متداول",
    [
      [
        "چطور اندازهٔ مناسب را پیدا کنم؟",
        "گزینه‌های اندازه را در صفحهٔ همان قطعه ببینید. اگر اطلاعات کافی نیست، پیش از سفارش از طریق فرم تماس سؤال کنید.",
      ],
      [
        "کجا وضعیت سفارش را ببینم؟",
        "پس از ورود، بخش سفارش‌ها در حساب کاربری را باز کنید.",
      ],
      [
        "هزینهٔ ارسال چه موقع مشخص می‌شود؟",
        "روش‌های فعال و هزینهٔ قابل اعمال در مرحلهٔ ثبت سفارش نمایش داده می‌شوند.",
      ],
    ],
  ],
  shipping: [
    "ارسال و مرجوعی",
    [
      [
        "تحویل سفارش",
        "روش‌های قابل انتخاب و هزینهٔ ارسال پیش از تأیید سفارش در فرایند خرید نمایش داده می‌شوند.",
      ],
      [
        "مرجوعی و تعویض",
        "پیش از ارسال قطعه برای مرجوعی، از طریق فرم تماس هماهنگ کنید. شمارهٔ سفارش را ذکر کنید و اطلاعات کارت را نفرستید. شرایط نهایی فروشنده را پیش از خرید بررسی کنید.",
      ],
    ],
  ],
  care: [
    "نگهداری زیورآلات",
    [
      [
        "نگهداری روزمره",
        "قطعه‌ها را جدا از هم و در فضای خشک نگه دارید. پیش از تماس با مواد شوینده، زیور را کنار بگذارید.",
      ],
      [
        "تمیز کردن",
        "برای قطعات حساس از محلول‌های خانگی استفاده نکنید. دستور نگهداری همان قطعه را بخوانید یا از آرا راهنمایی بگیرید.",
      ],
    ],
  ],
  privacy: [
    "راهنمای حریم خصوصی",
    [
      [
        "اطلاعات خرید و تماس",
        "اطلاعاتی که در فرم تماس یا ثبت سفارش وارد می‌کنید از طریق خدمات فروشگاه پردازش می‌شوند. اطلاعات بانکی را در فرم تماس ننویسید.",
      ],
      [
        "ترجیحات مرورگر",
        "فهرست علاقه‌مندی‌ها تنها در همین مرورگر ذخیره می‌شود و بین دستگاه‌ها همگام نیست.",
      ],
    ],
  ],
  terms: [
    "راهنمای شرایط خرید",
    [
      [
        "قیمت و موجودی",
        "قیمت‌ها و موجودی از فروشگاه دریافت می‌شوند. قیمت نهایی را پیش از تأیید سفارش بررسی کنید.",
      ],
      [
        "پرداخت و تحویل",
        "تنها از گزینه‌های پرداخت نمایش داده شده در مرحلهٔ ثبت سفارش استفاده کنید. شرایط تکمیلی فروشنده را پیش از خرید بررسی کنید.",
      ],
    ],
  ],
};
export function Guide() {
  const { topic } = useParams();
  const entry = Object.hasOwn(guides, topic || "") ? guides[topic] : null;
  return (
    <Chrome title={`${entry?.[0] || "صفحه پیدا نشد"} | آرا`}>
      <div className="ara-shell ara-section">
        <Breadcrumb title={entry?.[0] || "راهنما"} />
        <div className="ara-reading">
          <p className="ara-kicker" lang="en">
            CLIENT CARE
          </p>
          <h1>{entry?.[0] || "این راهنما پیدا نشد"}</h1>
          {entry?.[1].map(([label, body]) => (
            <details key={label} open={topic !== "faq"}>
              <summary>{label}</summary>
              <p>{body}</p>
            </details>
          ))}
          <Link className="ara-text-link" to="/contact">
            ارتباط با آرا {outward}
          </Link>
        </div>
      </div>
    </Chrome>
  );
}
export function Wishlist() {
  const ids = useSaved();
  const queries = useQueries({
    queries: ids.map((id) => ({
      queryKey: ["ara", "saved", id],
      queryFn: () => getProduct(id),
      enabled: online,
      staleTime: 30000,
      retry: false,
    })),
  });
  const rows = queries.flatMap((q) =>
    q.data && q.data.active !== false ? [q.data] : [],
  );
  return (
    <Chrome title="علاقه‌مندی‌ها | آرا">
      <div className="ara-shell ara-section">
        <Breadcrumb title="علاقه‌مندی‌ها" />
        <div className="ara-page-intro">
          <p className="ara-kicker" lang="en">
            YOUR WISHLIST
          </p>
          <h1>زیورهای برگزیدهٔ شما</h1>
          <p>این فهرست در همین مرورگر نگه‌داری می‌شود.</p>
        </div>
        {rows.length > 0 && <ProductGrid rows={rows} />}{" "}
        {ids.length === 0 && (
          <div className="ara-status">
            با انتخاب نشان قلب، قطعه‌ای را برای بعد نگه دارید.{" "}
            <Link to="/products">کشف زیورآلات</Link>
          </div>
        )}
        {online && queries.some((q) => q.isPending) && (
          <p role="status">در حال دریافت زیورها…</p>
        )}
        {ids.map((id, i) =>
          !online ||
          queries[i]?.isError ||
          (queries[i]?.isSuccess &&
            (!queries[i].data || queries[i].data.active === false)) ? (
            <div key={id} className="ara-status">
              {online
                ? "این قطعه قابل نمایش نیست."
                : "دریافت زیورهای ذخیره‌شده به اتصال فروشگاه نیاز دارد."}{" "}
              <Save id={id} />
            </div>
          ) : null,
        )}
      </div>
    </Chrome>
  );
}
export function AccountAccess() {
  return (
    <Chrome title="حساب کاربری | آرا">
      <div className="ara-shell ara-section">
        <Breadcrumb title="حساب کاربری" />
        <div className="ara-page-intro">
          <h1>حساب کاربری</h1>
          <p>
            ورود و مشاهدهٔ سفارش‌ها پس از اتصال فروشگاه در دسترس خواهند بود.
          </p>
          <Link className="ara-text-link" to="/products">
            بازگشت به فروشگاه {outward}
          </Link>
        </div>
      </div>
    </Chrome>
  );
}
