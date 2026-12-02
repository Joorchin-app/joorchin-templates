import type { NextConfig } from "next";

/**
 * پایهٔ مسیر — معادل `base: process.env.VITE_BASE || "/"` در vite.config.ts
 * طبق قرارداد J-T (START_HERE بند ۲): پیش‌نمایش Joorchin زیر /app/<id>/ سرو
 * می‌شود، پس هیچ مسیر ریشه‌ای نباید هاردکد شود.
 *
 * `env` باعث می‌شود مقدار به‌صورت یکسان به باندل سرور و مرورگر تزریق شود؛
 * بنابراین حتی اگر فقط VITE_BASE تنظیم شده باشد، هیدریشن نمی‌شکند.
 */
const rawBase = process.env.NEXT_PUBLIC_BASE_PATH || process.env.VITE_BASE || "";
const basePath =
  rawBase && rawBase !== "/" ? `/${rawBase.replace(/^\/+|\/+$/g, "")}` : undefined;

const nextConfig: NextConfig = {
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: rawBase,
  },
};

export default nextConfig;
