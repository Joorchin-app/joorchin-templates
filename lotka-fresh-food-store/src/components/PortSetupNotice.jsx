import { APP_ID } from "@/api/joorchin";

const NOTICE_STYLE = {
  position: "fixed",
  bottom: 12,
  insetInlineEnd: 12,
  zIndex: 90,
  padding: "10px 16px",
  maxWidth: "min(400px, calc(100vw - 24px))",
  maxHeight: "35vh",
  overflow: "auto",
  borderRadius: 8,
  boxShadow: "0 2px 12px #0003",
  background: "#fff8df",
  color: "#332700",
  fontSize: 13,
  lineHeight: 1.6,
};

export default function PortSetupNotice() {
  const configured = Boolean(APP_ID);
  return (
    <details style={NOTICE_STYLE}>
      <summary style={{ cursor: "pointer", fontWeight: 600 }}>Template setup / راه‌اندازی قالب</summary>
      {!configured ? (
        <p>Connect a destination Joorchin app to enable its store services. / برای فعال شدن سرویس‌های فروشگاه، برنامه مقصد جورچین را متصل کنید.</p>
      ) : (
        <p>The catalog, cart, and checkout use the destination app’s Joorchin Ecommerce services when provisioned; availability depends on the app’s setup. / کاتالوگ، سبد خرید و تسویه از سرویس‌های فروشگاه برنامه مقصد استفاده می‌کنند؛ دسترسی به پیکربندی آن وابسته است.</p>
      )}
    </details>
  );
}
