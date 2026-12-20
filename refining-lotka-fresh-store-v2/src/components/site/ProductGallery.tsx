import { photo } from "@/lib/images";

import { useState } from "react";

/**
 * Crossfade gallery built from stacked images + CSS opacity transitions:
 * the frame keeps a fixed square aspect ratio, so switching views never
 * shifts layout, and inactive views are removed from assistive tech.
 */
export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const list = images.length ? images : ["lotka:counter"];
  const [active, setActive] = useState(0);
  const currentIndex = Math.min(active, list.length - 1);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square overflow-hidden border border-kraft-line bg-kraft-deep">
        {list.map((src, i) => (
          <img
            key={src + i}
            src={photo(src)}
            alt={i === currentIndex ? name : ""}
            aria-hidden={i !== currentIndex}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 motion-reduce:transition-none ${
              i === currentIndex ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
        ))}
        <span className="stamp absolute right-4 top-4 !bg-pine !text-kraft">لوتکا</span>
      </div>

      {list.length > 1 && (
        <ul className="grid grid-cols-4 gap-3">
          {list.map((src, i) => (
            <li key={src + i}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`نمای ${i + 1} از ${list.length}`}
                aria-current={i === currentIndex || undefined}
                className={`aspect-square min-h-11 w-full overflow-hidden border-2 transition-colors ${
                  i === currentIndex ? "border-persimmon" : "border-kraft-line hover:border-pine"
                }`}
              >
                <img
                  src={photo(src)}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
