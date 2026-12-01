import { useState, useId } from "react";
import { fmtPrice, fmtNum } from "@/lib/format";
import { useLang } from "@/lib/haven-i18n";
import Icon from "./Icon";

/** Amortization mortgage calculator with Miami-Dade tax/insurance estimates. */
export default function MortgageCalculator({ prop }) {
  const { locale, t } = useLang();
  const uid = useId();
  const [price, setPrice] = useState(prop.price);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);

  const money = (n) => "$" + fmtNum(Math.round(n), locale);

  const downPct = down;
  const downAmt = (price * downPct) / 100;
  const loan = Math.max(price - downAmt, 0);
  const r = rate / 100 / 12;
  const n = term * 12;
  const pi = r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n;
  const taxes = (price * 0.011) / 12;
  const ins = (price * 0.006) / 12;
  const hoa = prop.hoa || 0;
  const total = pi + taxes + ins + hoa;

  const rows = [
    ["loanAmount", money(loan)],
    ["pi", money(pi)],
    ["taxes", money(taxes)],
    ["insurance", money(ins)],
    ...(hoa ? [["hoa", money(hoa)]] : []),
  ];

  return (
    <div className="side-card">
      <h3>{t("property.calcTitle")}</h3>
      <p className="sc-sub">{t("property.calcSub")}</p>
      <div className="calc-field calc-row">
        <div className="field" style={{ margin: 0 }}>
          <label htmlFor={`${uid}price`}>{t("property.homePrice")}</label>
          <input id={`${uid}price`} type="number" min="100000" step="50000" value={price}
            onChange={(e) => setPrice(Math.max(+e.target.value || 0, 100000))} />
        </div>
        <div className="field" style={{ margin: 0 }}>
          <label htmlFor={`${uid}rate`}>{t("property.rate")}</label>
          <input id={`${uid}rate`} type="number" min="1" max="12" step="0.1" value={rate}
            onChange={(e) => setRate(Math.min(Math.max(+e.target.value || 0, 0.5), 12))} />
        </div>
      </div>
      <div className="calc-field">
        <div className="calc-head">
          <label htmlFor={`${uid}down`}>{t("property.down")}</label>
          <output>{downPct}% · {money(downAmt)}</output>
        </div>
        <input id={`${uid}down`} type="range" min="0" max="60" step="1" value={downPct} style={{ "--fill": (downPct / 60) * 100 + "%" }}
          onChange={(e) => setDown(+e.target.value)} />
      </div>
      <div className="calc-field">
        <label htmlFor={`${uid}term`}>{t("property.term")}</label>
        <div className="select-wrap">
          <select id={`${uid}term`} value={term} onChange={(e) => setTerm(+e.target.value)}>
            {[30, 20, 15, 10].map((y) => (
              <option key={y} value={y}>{y} {t("property.years")}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="calc-result">
        <span className="cr-label">{t("property.monthly")}</span>
        <div className="calc-total"><bdi>{money(total)}</bdi><small>{t("property.perMo")}</small></div>
        <div className="calc-break">
          {rows.map(([k, v]) => (
            <div key={k}><span>{t(`property.${k}`)}</span><b><bdi>{v}</bdi></b></div>
          ))}
        </div>
      </div>
      <p className="calc-note">{t("property.calcNote")}</p>
    </div>
  );
}
