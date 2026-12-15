"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const list = images.length ? images : ["/images/source-image-unavailable.png"];
  const [active, setActive] = useState(0);
  const current = list[Math.min(active, list.length - 1)];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square overflow-hidden border border-kraft-line bg-kraft-deep">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={current}
            alt={name}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <span className="stamp absolute right-4 top-4 !bg-pine !text-kraft">لوتکا</span>
      </div>

      {list.length > 1 && (
        <ul className="grid grid-cols-4 gap-3">
          {list.map((src, i) => (
            <li key={src + i}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`نمای ${i + 1}`}
                aria-current={i === active}
                className={`aspect-square w-full overflow-hidden border-2 transition-colors ${
                  i === active ? "border-persimmon" : "border-kraft-line hover:border-pine"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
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
