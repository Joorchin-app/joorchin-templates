"use client";

import { useState } from "react";

export interface FaqItem {
  q: string;
  a: string;
}

export function Accordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <dt>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-right transition hover:text-deep"
              >
                <span className="flex items-start gap-3">
                  <span className="num mt-1 text-[0.8rem] font-bold text-clay">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading font-bold">{item.q}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-lg leading-none transition-transform duration-200 ${
                    isOpen ? "rotate-45 border-deep text-deep" : "text-ink-soft"
                  }`}
                >
                  +
                </span>
              </button>
            </dt>
            <dd
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-9 text-[0.95rem] leading-relaxed text-ink-soft">
                  {item.a}
                </p>
              </div>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
