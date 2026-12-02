import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import { fmtPrice, fmtNum } from "@/lib/format";
import { useLang, fieldText } from "@/lib/haven-i18n";
import { locById } from "@/data/properties";
import Icon from "./Icon";
import { HeartButton } from "./HeartButton";

export default function PropertyCard({ p }) {
  const { locale, t } = useLang();
  const lang = locale === "fa" ? "fa" : "en";
  const name = p[lang].name;
  const tag = p[lang].tag;
  const loc = locById(p.locationId);
  return (
    <article className="card reveal in" data-id={p.id}>
      <div className="card-media">
        <Link to={`/property/${p.id}`} aria-label={name}>
          <img src={image(p.images[0])} alt={`${name} — ${p.address}`} loading="lazy" />
        </Link>
        {tag ? <span className="card-tag">{tag}</span> : null}
        {p.isNew ? <span className="card-tag card-tag-new">{t("card.new")}</span> : null}
        <HeartButton id={p.id} />
      </div>
      <div className="card-body">
        <div className="card-price"><bdi>{fmtPrice(p.price, locale)}</bdi></div>
        <h3 className="card-name">
          <Link to={`/property/${p.id}`}>{name}</Link>
        </h3>
        <p className="card-addr">
          <Icon name="pin" />
          <span>
            <bdi dir="ltr">{p.address}</bdi> · {fieldText(loc, locale)}
          </span>
        </p>
        <div className="card-specs">
          <span><Icon name="bed" /> {p.beds} {t("common.beds")}</span>
          <span><Icon name="bath" /> {p.baths} {t("common.baths")}</span>
          <span><Icon name="area" /> {fmtNum(p.sqft, locale)} {t("common.sqft")}</span>
        </div>
      </div>
    </article>
  );
}
