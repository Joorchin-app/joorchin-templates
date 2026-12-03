import CheckoutView from "@/site/components/checkout-view";
function CheckoutPage() {
  return <div className="shell py-10 lg:py-14">
      <header className="mb-8">
        <p className="eyebrow">گام ۲ از ۲</p>
        <h1 className="display mt-2 text-3xl text-white sm:text-4xl">پرداخت</h1>
        <p className="mt-3 max-w-2xl text-sm leading-loose text-zinc-400">
          سفارش‌های ثبت‌شده تا ساعت ۱۶ همان شب از انبار خارج می‌شوند. لینک پیگیری و تأییدیه‌ی تطبیق
          با خودروی شما برایتان ارسال می‌شود.
        </p>
      </header>
      <CheckoutView />
    </div>;
}
export {
  CheckoutPage as default
};
