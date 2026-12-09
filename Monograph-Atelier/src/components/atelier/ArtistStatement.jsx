import { useEffect, useState } from "react";
import { isJoorchinConfigured, listModel } from "@/lib/joorchin-sdk";
import { handleImageError, resolveImageKey } from "./artUtils";

const EXHIBITIONS = [
  { year: "۱۴۰۴", title: "هندسه سکوت — نمایشگاه انفرادی", city: "TEHRAN · ASAR GALLERY" },
  { year: "۱۴۰۳", title: "کویر بژ — منتخب دوسالانه عکاسی", city: "TEHRAN · MUSEUM OF CONTEMPORARY ART" },
  { year: "۲۰۲۵", title: "Northern Gaze — Group Exhibition", city: "DUBAI · CARBON 12" },
  { year: "۱۴۰۲", title: "ریتم شیشه — فینالیست جایزه عکاسی معماری", city: "ISFAHAN · ARTBOX BASTAN" },
];

const COLLABORATIONS = ["Vogue Arabia", "Dezeen", "Hahnemühle", "Aesop", "BMW Middle East", "Memari Iran"];

export default function ArtistStatement() {
  const [exhibitions, setExhibitions] = useState(EXHIBITIONS);
  const [collaborations, setCollaborations] = useState(COLLABORATIONS);

  useEffect(() => {
    if (!isJoorchinConfigured()) return;
    let active = true;
    listModel("exhibition", { sort: "created_at", limit: 30 })
      .then((rows) => {
        if (active && Array.isArray(rows) && rows.length > 0) {
          setExhibitions(rows);
        }
      })
      .catch(() => {
        /* keep static EXHIBITIONS fallback */
      });

    listModel("collaboration", { sort: "created_at", limit: 30 })
      .then((rows) => {
        if (!active || !Array.isArray(rows) || rows.length === 0) return;
        const names = rows.map((row) => row.name).filter(Boolean);
        if (names.length > 0) setCollaborations(names);
      })
      .catch(() => {
        /* keep static COLLABORATIONS fallback */
      });

    return () => {
      active = false;
    };
  }, []);
  return (
    <section id="artist" className="atelier-section" style={{ paddingTop: 0 }}>
      <div className="atelier-container">
        <div className="artist-grid">
          <div className="artist-portrait">
            <img
              src={resolveImageKey("plate_07")}
              alt="پرتره هنرمند در آتلیه"
              loading="lazy"
              onError={handleImageError}
            />
            <span className="portrait-tag">LEICA M11 MONOCHROM · 50MM · SELF PORTRAIT</span>
          </div>

          <div className="artist-statement">
            <span className="section-kicker">07 — ARTIST STATEMENT</span>
            <h3 style={{ marginTop: "1rem" }}>
              عکاسی برای من ثبت زیبایی نیست؛ <strong>تمرین دیدن</strong> است.
            </h3>
            <p>
              من آتلیه مونوگراف را در سال ۱۳۹۸ با یک دوربین و یک اتاق نورگیر تأسیس کردم.
              از آن روز تا امروز، تمرکزم بر Photography به‌مثابه زبان معماری بوده است؛
              زبانی که در آن نور، مقیاس و مصالح، واژگان اصلی‌اند. هر پروژه برای من
              یک پژوهش بصری است، نه صرفاً یک سفارش.
            </p>
            <p>
              در پرتره‌ها به دنبال لحظه‌ای هستم که شخص، نقاب روزمره را کنار می‌گذارد.
              در معماری، به دنبال هندسه‌ای که نفس می‌کشد. و در طبیعت بی‌جان،
              به دنبال رد دست سازنده روی ماده. همه این‌ها در نهایت به یک نقطه می‌رسند:
              قاب‌هایی که در آن‌ها زمان برای لحظه‌ای از حرکت بازمی‌ایستد.
            </p>
            <p>
              تمام آثار برای چاپ Fine Art آماده‌سازی می‌شوند و به‌صورت شخصی در آتلیه
              کنترل کیفیت و امضا می‌شوند. هر نسخه محدود است و هرگز بازچاپ نمی‌شود.
            </p>

            <div className="artist-exhibitions">
              <div className="exh-title">SELECTED EXHIBITIONS &amp; AWARDS</div>
              {exhibitions.map((exhibition) => (
                <div key={exhibition._id || `${exhibition.year}-${exhibition.title}`} className="exh-row">
                  <span className="exh-year">{exhibition.year}</span>
                  <span>{exhibition.title}</span>
                  <span className="exh-city">{exhibition.city}</span>
                </div>
              ))}
            </div>

            <div className="artist-collabs">
              <div className="collab-title">SELECTED COLLABORATIONS</div>
              <div className="collab-list">
                {collaborations.map((brand) => (
                  <span key={brand}>{brand}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
