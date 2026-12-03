import { cn } from "@/site/utils/cn";
const BARS = [1, 2, 3, 4, 5];
function levelLabel(level) {
  if (level <= 2) return "Beginner-friendly";
  if (level === 3) return "Intermediate";
  return "Advanced";
}
function LevelBars({ level, className }) {
  const hot = level >= 4;
  return <div className={cn("flex items-end gap-[3px]", className)} role="img" aria-label={`Difficulty ${level} of 5, ${levelLabel(level)}`}>
      {BARS.map((n) => <span
    key={n}
    className={cn("w-[5px] transition-colors", n <= level ? hot ? "bg-neon" : "bg-lime" : "bg-bone/20")}
    style={{ height: 5 + n * 3 }}
  />)}
    </div>;
}
function DifficultyMeter({ level }) {
  return <div className="inline-flex items-center gap-2.5 bg-ink/75 px-2.5 py-1.5 backdrop-blur-sm">
      <LevelBars level={level} />
      <span className="text-xs font-bold uppercase tracking-[0.16em] text-bone">
        Level {level} · {levelLabel(level)}
      </span>
    </div>;
}
export {
  DifficultyMeter,
  LevelBars,
  levelLabel
};
