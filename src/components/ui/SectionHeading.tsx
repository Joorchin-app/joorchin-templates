import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      <p className={cn("mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-lime", centered && "justify-center")}>
        <span className="h-px w-8 bg-lime" />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-lime" />}
      </p>
      <h2 className="display text-6xl text-bone sm:text-7xl lg:text-8xl">{title}</h2>
      {description && (
        <p className={cn("mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg", centered && "mx-auto")}>{description}</p>
      )}
    </Reveal>
  );
}
