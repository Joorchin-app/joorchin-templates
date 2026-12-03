import TrackOrderView from "@/site/components/track-order-view";
function TrackPage() {
  return <div className="shell py-12 lg:py-16">
      <header className="max-w-2xl">
        <p className="eyebrow">پیگیری سفارش</p>
        <h1 className="display mt-2 text-3xl text-white sm:text-4xl">قطعات من کجاست؟</h1>
        <p className="mt-3 text-sm leading-loose text-zinc-400">
          سفارش‌ها به‌طور میانگین ۴۲ دقیقه در صف برداشت می‌مانند. شماره سفارش را وارد کنید تا دقیقاً
          ببینید کجاست.
        </p>
      </header>

      <div className="mt-8 max-w-2xl">
        <TrackOrderView />
      </div>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
    {
      title: "\u0632\u0645\u0627\u0646\u200C\u0647\u0627\u06CC \u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062B\u0628\u062A",
      body: "\u0633\u0627\u0639\u062A \u06F1\u06F6 \u0628\u0631\u0627\u06CC \u0627\u0631\u0633\u0627\u0644 \u0647\u0645\u0627\u0646 \u0631\u0648\u0632. \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627\u06CC \u0627\u06A9\u0633\u067E\u0631\u0633 \u0647\u0645\u06CC\u0634\u0647 \u0627\u0648\u0644 \u0627\u0632 \u0647\u0645\u0647 \u0628\u0631\u062F\u0627\u0634\u062A \u0645\u06CC\u200C\u0634\u0648\u0646\u062F."
    },
    {
      title: "\u0627\u0631\u0633\u0627\u0644 \u0686\u0646\u062F\u067E\u0627\u0631\u062A\u06CC",
      body: "\u0627\u06AF\u0631 \u06CC\u06A9 \u0631\u062F\u06CC\u0641 \u062F\u0631 \u0634\u0639\u0628\u0647\u200C\u06CC \u062F\u06CC\u06AF\u0631\u06CC \u0628\u0627\u0634\u062F\u060C \u0628\u062F\u0648\u0646 \u0647\u0632\u06CC\u0646\u0647\u200C\u06CC \u0627\u0636\u0627\u0641\u0647 \u062C\u062F\u0627\u06AF\u0627\u0646\u0647 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u0645 \u062A\u0627 \u0633\u0641\u0627\u0631\u0634 \u0645\u0639\u0637\u0644 \u0646\u0634\u0648\u062F."
    },
    {
      title: "\u0645\u0634\u06A9\u0644 \u062F\u0631 \u062A\u062D\u0648\u06CC\u0644",
      body: "\u0622\u0633\u06CC\u0628\u200C\u062F\u06CC\u062F\u0647 \u06CC\u0627 \u0646\u0627\u0642\u0635\u061F \u0628\u0647 \u0627\u06CC\u0645\u06CC\u0644 \u062A\u0623\u06CC\u06CC\u062F\u06CC\u0647 \u0639\u06A9\u0633 \u0628\u0641\u0631\u0633\u062A\u06CC\u062F \u0648 \u0647\u0645\u0627\u0646 \u0631\u0648\u0632 \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F."
    }
  ].map((item) => <div key={item.title} className="card p-6">
            <h2 className="display text-sm text-white">{item.title}</h2>
            <p className="mt-2 text-sm leading-loose text-zinc-400">{item.body}</p>
          </div>)}
      </section>
    </div>;
}
export {
  TrackPage as default
};
