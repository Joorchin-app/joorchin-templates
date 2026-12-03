import { image as managedImage } from "@/lib/images";
import { motion } from "framer-motion";
import { ArrowDown, Flame } from "lucide-react";
import { stats } from "@/site/lib/catalog";
function nextRoast() {
  const d = /* @__PURE__ */ new Date();
  const day = d.getDay();
  const target = day <= 2 ? 2 : day <= 5 ? 5 : 9;
  const diff = (target - day + 7) % 7 || 7;
  const r = new Date(d);
  r.setDate(d.getDate() + diff);
  try {
    return r.toLocaleDateString("fa-IR", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
  } catch {
    return r.toDateString();
  }
}
function Hero() {
  const roast = nextRoast();
  return <section id="top" className="relative pt-16 md:pt-[74px]">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-stretch lg:grid-cols-[1.02fr_1fr]">
        {
    /* Right: type block (RTL) */
  }
        <div className="relative flex flex-col justify-center px-5 py-12 md:px-8 lg:py-24 xl:ps-14">
          <motion.p
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="eyebrow flex items-center gap-2 text-crema"
  >
            <Flame size={12} /> برشته‌کاری · تجهیزات · طراحی کافه
          </motion.p>

          <motion.h1
    initial={{ opacity: 0, y: 26 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.08 }}
    className="mt-6 font-display text-[clamp(2.9rem,7.6vw,6.6rem)] leading-[1.15] font-black tracking-normal"
  >
            از اولین
            <br />
            <span className="nastaliq inline-block align-baseline text-crema">
              طرح
            </span>{" "}
            تا اولین
            <br />
            <span className="font-black">سرو.</span>
          </motion.h1>

          <motion.p
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.2 }}
    className="mt-7 max-w-[46ch] text-[17px] leading-[1.9] text-ink/75"
  >
            ما هر سه‌شنبه و جمعه قهوه تخصصی برشته می‌کنیم، دستگاه‌های اسپرسویی
            که آن را دم می‌کنند تأمین می‌کنیم و کافه‌های تازه را از صفر تا صد
            راه می‌اندازیم: طراحی، تجهیزات، آموزش و افتتاح. یک تیم، یک برنامه،
            یک شماره تماس.
          </motion.p>

          <motion.div
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.3 }}
    className="mt-9 flex flex-wrap items-center gap-3"
  >
            <a
    href="#beans"
    className="group flex items-center gap-2 bg-ink px-7 py-4 text-[12px] font-medium text-paper transition hover:bg-crema"
  >
              خرید قهوه این هفته
              <ArrowDown
    size={14}
    className="transition-transform group-hover:translate-y-0.5"
  />
            </a>
            <a
    href="#studio"
    className="flex items-center gap-2 border border-ink/30 px-7 py-4 text-[12px] font-medium transition hover:bg-ink hover:text-paper"
  >
              کافه‌ام را راه بیندازید
            </a>
            <div className="ms-1 border-s border-ink/20 ps-4">
              <p className="font-mono text-[10px] font-medium text-ink/50">
                برشته بعدی
              </p>
              <p className="num font-display text-lg">{roast}</p>
            </div>
          </motion.div>

          <motion.dl
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.9, delay: 0.5 }}
    className="mt-12 grid max-w-[560px] grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/20 pt-6 sm:grid-cols-4"
  >
            {stats.map((s) => <div key={s.label}>
                <dt className="num font-display text-[26px] leading-none font-bold">
                  {s.value}
                </dt>
                <dd className="mt-1.5 text-[12px] leading-tight font-medium text-ink/55">
                  {s.label}
                </dd>
              </div>)}
          </motion.dl>
        </div>

        {
    /* Left: full-bleed image (RTL) */
  }
        <motion.div
    initial={{ opacity: 0, scale: 1.04 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.1 }}
    className="relative min-h-[46vh] overflow-hidden bg-roast lg:min-h-[calc(100vh-74px)]"
  >
          <img
    src={managedImage("images_hero_jpg")}
    alt="دستگاه اسپرسوی دستی کرومی روی پیشخوان چوبی در نور صبح"
    className="absolute inset-0 h-full w-full object-cover object-[56%_50%]"
  />
          <div className="absolute inset-0 bg-gradient-to-l from-paper/70 via-transparent to-transparent lg:from-paper/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-roast/70 via-transparent to-transparent" />

          <div className="absolute bottom-[38%] right-[46%] hidden lg:block">
            {[0, 0.9, 1.8].map((d) => <span
    key={d}
    className="steam absolute block h-14 w-1.5 rounded-full bg-paper/45 blur-[6px]"
    style={{ animationDelay: `${d}s` }}
  />)}
          </div>

          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 md:inset-x-8">
            <p
    dir="rtl"
    className="max-w-[30ch] text-[11px] leading-relaxed text-paper/85"
  >
              میز کارخانه، پیشخوان شماره ۴ — دمای ۹۲٫۵ درجه، ۱۸٫۵ گرم ورودی،
              ۳۸ گرم خروجی، ۲۷ ثانیه.
            </p>
            <span className="num shrink-0 bg-paper px-3 py-1.5 font-mono text-[10px] text-ink">
              ۰۱ / ۰۷
            </span>
          </div>
        </motion.div>
      </div>

      {
    /* Marquee band */
  }
      <div className="overflow-hidden border-y border-ink/20 bg-paper-deep py-3">
        <div className="animate-marquee flex w-max gap-10 font-mono text-[11.5px] whitespace-nowrap text-ink/70">
          {Array.from({ length: 2 }).map((_, k) => <span key={k} className="flex gap-10">
              {[
    "\u0633\u0647\u200C\u0634\u0646\u0628\u0647 \u0648 \u062C\u0645\u0639\u0647 \u0628\u0631\u0634\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F",
    "\u0627\u0631\u0633\u0627\u0644 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0628\u0627\u0644\u0627\u06CC \u06F6\u06F0 \u062F\u0644\u0627\u0631",
    "\u062A\u0646\u0638\u06CC\u0645 \u0648 \u0641\u06CC\u0644\u062A\u0631 \u0622\u0628 \u0634\u0627\u0645\u0644 \u0627\u0633\u062A",
    "\u06F1\u06F4\u06F2 \u06A9\u0627\u0641\u0647 \u0627\u0632 \u06F2\u06F0\u06F1\u06F4 \u062A\u0627 \u0627\u0645\u0631\u0648\u0632",
    "\u0639\u0645\u062F\u0647\u200C\u0641\u0631\u0648\u0634\u06CC \u0627\u0632 \u0647\u0641\u062A\u0647\u200C\u0627\u06CC \u06F6 \u06A9\u06CC\u0644\u0648",
    "\u0646\u0635\u0628 \u0648 \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u062F\u0633\u062A\u06AF\u0627\u0647 \u062F\u0631 \u0645\u062D\u0644",
    "\u062C\u0634\u0646 \u0628\u0631\u0634\u062A\u0647\u200C\u06A9\u0627\u0631\u06CC \u0647\u0631 \u0634\u0646\u0628\u0647 \u0633\u0627\u0639\u062A \u06F1\u06F0",
    "\u0628\u062F\u0648\u0646 \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0627\u0646\u062D\u0635\u0627\u0631\u06CC"
  ].map((t) => <span key={t} className="flex items-center gap-10">
                  {t}
                  <span className="text-crema">◆</span>
                </span>)}
            </span>)}
        </div>
      </div>
    </section>;
}
export {
  Hero
};
