import { useContext, useRef, useState } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "@/api/plugins/ecommerce";
import { getPage } from "@/api/plugins/cms";
import { listFaqs } from "@/api/plugins/faq-kb";
import { CartContext } from "@/lib/cart-context";
import { image } from "@/lib/images";
import Chrome, { Breadcrumb, online, outward, Status } from "./Chrome";
import { ProductCard, productPath, Save, useSaved } from "./Store";

function useEditorialPage(slug) {
  return useQuery({
    queryKey: ["ara", "editorial", slug],
    queryFn: async () => {
      const page = await getPage(slug);
      return page &&
        !Array.isArray(page) &&
        page.published !== false &&
        typeof page.title === "string" &&
        typeof page.body === "string"
        ? { title: page.title, body: page.body }
        : null;
    },
    enabled: online && Boolean(slug),
    staleTime: 60_000,
    retry: false,
  });
}

export function About() {
  const page = useEditorialPage("ara-story");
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
            <h1>{page.data?.title || "زیور، به زبان شما"}</h1>
            {page.data ? (
              <p className="ara-description">{page.data.body}</p>
            ) : (
              <>
                <p>
                  بعضی زیورها برای یک شب انتخاب می‌شوند و سال‌ها می‌مانند. بعضی
                  دیگر از همان روز اول بخشی از عادت هر روزهٔ ما می‌شوند.
                </p>
                <p>
                  آرا فضایی برای دیدن و انتخاب کردن است: از فرم‌های ساده‌ای که
                  کنار همه‌چیز می‌نشینند تا قطعه‌ای که تنها نقطهٔ درخشان یک
                  ترکیب است.
                </p>
              </>
            )}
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
  const policy = useEditorialPage(
    entry && topic !== "faq" ? `ara-${topic}` : null,
  );
  const faqs = useQuery({
    queryKey: ["ara", "faq"],
    queryFn: () =>
      listFaqs({ filter: { active: true }, sort: "sortOrder", limit: 100 }),
    enabled: online && topic === "faq",
    staleTime: 60_000,
    retry: false,
  });
  const title = policy.data?.title || entry?.[0];
  const faqRows =
    faqs.data?.filter(
      (row) => row.active !== false && row.question && row.answer,
    ) || [];
  return (
    <Chrome title={`${title || "صفحه پیدا نشد"} | آرا`}>
      <div className="ara-shell ara-section">
        <Breadcrumb title={entry?.[0] || "راهنما"} />
        <div className="ara-reading">
          <p className="ara-kicker" lang="en">
            CLIENT CARE
          </p>
          <h1>{title || "این راهنما پیدا نشد"}</h1>
          {online && topic === "faq" ? (
            <Status query={faqs} empty="هنوز پرسشی منتشر نشده است.">
              {faqRows.length ? (
                <>
                  {faqRows.map((row) => (
                    <details key={row._id}>
                      <summary>{row.question}</summary>
                      <p className="ara-description">{row.answer}</p>
                    </details>
                  ))}
                </>
              ) : null}
            </Status>
          ) : policy.data ? (
            <p className="ara-description">{policy.data.body}</p>
          ) : (
            entry?.[1].map(([label, body]) => (
              <details key={label} open={topic !== "faq"}>
                <summary>{label}</summary>
                <p>{body}</p>
              </details>
            ))
          )}
          {online && entry && topic !== "faq" && !policy.data && (
            <p role="status">
              {policy.isPending
                ? "در حال دریافت راهنمای فروشنده…"
                : "راهنمای رسمی فروشنده در دسترس نیست؛ برای اطلاع از شرایط با آرا تماس بگیرید."}
            </p>
          )}
          <Link className="ara-text-link" to="/contact">
            ارتباط با آرا {outward}
          </Link>
        </div>
      </div>
    </Chrome>
  );
}
function SavedProduct({ product }) {
  const cart = useContext(CartContext);
  const lock = useRef(false);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const needsOption = Boolean(product.variants?.length);
  const soldOut = typeof product.stock === "number" && product.stock <= 0;
  async function add() {
    if (lock.current || !cart || cart.unavailable || needsOption || soldOut)
      return;
    lock.current = true;
    setPending(true);
    setStatus("");
    try {
      await cart.add(product._id, 1);
      setStatus("به سبد اضافه شد.");
    } catch {
      setStatus("افزودن ممکن نشد؛ موجودی را بررسی کنید.");
    } finally {
      lock.current = false;
      setPending(false);
    }
  }
  return (
    <div>
      <ProductCard product={product} />
      {needsOption ? (
        <Link className="ara-text-link" to={productPath(product._id)}>
          انتخاب مدل {outward}
        </Link>
      ) : (
        <button
          className="ara-plain"
          type="button"
          onClick={add}
          disabled={
            soldOut || pending || !cart || cart.unavailable || cart.mutating
          }
        >
          {soldOut ? "ناموجود" : pending ? "در حال افزودن…" : "افزودن به سبد"}
        </button>
      )}
      <p role="status">{status}</p>
    </div>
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
        {rows.length > 0 && (
          <div className="ara-products">
            {rows.map((product) => (
              <SavedProduct key={product._id} product={product} />
            ))}
          </div>
        )}{" "}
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
