import { ClipboardList, FileText, Hammer, PlayCircle, Radio, type LucideIcon } from "lucide-react";
import type { LessonType } from "@/data/courses";

/** Icon per lesson type. The label is `t("lessonType.<type>")` from the locale catalogues. */
export const LESSON_ICON: Record<LessonType, LucideIcon> = {
  video: PlayCircle,
  reading: FileText,
  quiz: ClipboardList,
  project: Hammer,
  live: Radio,
};

export function LessonIcon({ type, size = 18, className }: { type: LessonType; size?: number; className?: string }) {
  const Icon = LESSON_ICON[type];
  return <Icon size={size} className={className} />;
}
