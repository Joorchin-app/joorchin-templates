/** پیش‌تنظیم‌های مشترک حرکت — منحنی ورود و واریانت‌های پلکانی. */

export const EASE_OUT = [0.16, 1, 0.3, 1];

export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

export const riseItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};
