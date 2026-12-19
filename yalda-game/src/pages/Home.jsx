import { Link } from 'react-router-dom';
import { LEVELS, FIRST_REWARD_LEVEL, LEVEL_SECONDS, MAX_DISCOUNT_PERCENT } from '@/game/levels.js';
import { toFa, percentLabel, clockLabel } from '@/game/format.js';
import '@/game/yalda.css';

const ladder = LEVELS.filter((row) => row.level >= FIRST_REWARD_LEVEL);

export default function Home() {
  return (
    <main className="yl-page" dir="rtl">
      <div className="yl-wrap">
        <header className="yl-hero">
          <h1>شب یلدا | تا طلوع دوام بیار</h1>
          <p className="yl-tagline">تا طلوع دوام بیار و تا {percentLabel(MAX_DISCOUNT_PERCENT)} تخفیف بگیر</p>
          <p>
            سفرهٔ یلدا را از آدم‌برفی‌ها، ارواح سرد و پرتاب‌کننده‌های یخ نگه دار. هر مرحله {toFa(LEVEL_SECONDS)} ثانیه
            است و با رسیدن به هر مرحله از سوم به بعد، یک سطح تخفیف تازه باز می‌شود.
          </p>
          <div className="yl-cta">
            <Link className="yl-btn yl-btn--primary" to="/play">
              شروع بازی
            </Link>
            <a className="yl-btn" href="#reward-ladder">
              جدول جایزه‌ها
            </a>
          </div>
          <p className="yl-banner-preview" role="note">
            نسخهٔ آزمایشی: در این نسخه کد تخفیف واقعی صادر نمی‌شود و پرداخت هنوز متصل نیست. امتیازها و سطح‌ها فقط برای
            آزمایش نمایش داده می‌شوند.
          </p>
        </header>

        <section className="yl-section" id="reward-ladder" aria-labelledby="ladder-title">
          <h2 id="ladder-title">جدول جایزه‌ها</h2>
          <ol className="yl-ladder">
            {ladder.map((row) => (
              <li key={row.level} data-top={row.level === LEVELS.length ? 'true' : 'false'}>
                <div className="yl-rung-level">
                  مرحلهٔ {toFa(row.level)} · ورود در {clockLabel(row.enterSeconds)}
                </div>
                <div className="yl-rung-name">{row.name}</div>
                <div className="yl-rung-percent">{percentLabel(row.rewardPercent)}</div>
              </li>
            ))}
          </ol>
        </section>

        <section className="yl-section" aria-labelledby="terms-title">
          <h2 id="terms-title">شرایط</h2>
          <p className="yl-terms">
            از مرحلهٔ ۳ به بعد، با رسیدن به هر مرحله یه کد تخفیف تازه می‌گیری. اگه ببازی، کدهات می‌مونن. توی این
            جشنواره فقط یک بار می‌تونی از تخفیف استفاده کنی. بعد از خرید، بقیهٔ کدها هم غیرفعال می‌شن.
          </p>
          <p className="yl-terms">
            این متن پیش‌نویس است. پلن مجاز، ماه اعتبار، مهلت دقیق، سقف ظرفیت و مبلغ تمدید قبل از انتشار کمپین اضافه
            می‌شود.
          </p>
        </section>
      </div>
    </main>
  );
}
