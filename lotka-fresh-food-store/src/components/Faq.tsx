"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string; cat?: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-pine/25 border-y-2 border-pine">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="paper-grain bg-[#fbf7ee]">
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-4 px-4 py-5 text-right sm:px-6"
              >
                <span className="font-display text-xl text-sage tabular-nums">
                  {String(i + 1).padStart(2, "0").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])}
                </span>
                <span
                  className={`flex-1 text-lg font-bold transition-colors sm:text-xl ${
                    isOpen ? "text-persimmon-600" : "text-pine"
                  }`}
                >
                  {item.q}
                </span>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center border border-pine transition-transform duration-300 ${
                    isOpen ? "rotate-45 bg-pine text-kraft" : "text-pine"
                  }`}
                >
                  <Plus size={17} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.2, 0.7, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-4 pb-6 pr-[4.5rem] text-sm leading-8 text-ink/75 sm:px-6 sm:pr-[5.5rem]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
