import { cn } from "@/utils/cn";

const BARS = [1, 2, 3, 4, 5];

export function levelLabel(level: number): string {
  if (level <= 2) return "Beginner-friendly";
  if (level === 3) return "Intermediate";
  return "Advanced";
}

/** Five rising bars; turns orange at level 4+. */
export function LevelBars({ level, className }: { level: number; className?: string }) {
  const hot = level >= 4;
  return (
    <div className={cn("flex items-end gap-[3px]", className)} role="img" aria-label={`Difficulty ${level} of 5, ${levelLabel(level)}`}>
      {BARS.map((n) => (
        <span
          key={n}
          className={cn("w-[5px] transition-colors", n <= level ? (hot ? "bg-neon" : "bg-lime") : "bg-bone/20")}
          style={{ height: 5 + n * 3 }}
        />
      ))}
    </div>
  );
}

export function DifficultyMeter({ level }: { level: number }) {
  return (
    <div className="inline-flex items-center gap-2.5 bg-ink/75 px-2.5 py-1.5 backdrop-blur-sm">
      <LevelBars level={level} />
      <span className="text-xs font-bold uppercase tracking-[0.16em] text-bone">
        Level {level} · {levelLabel(level)}
      </span>
    </div>
  );
}
