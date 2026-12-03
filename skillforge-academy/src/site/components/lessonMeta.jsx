import { ClipboardList, FileText, Hammer, PlayCircle, Radio } from "lucide-react";
const LESSON_ICON = {
  video: PlayCircle,
  reading: FileText,
  quiz: ClipboardList,
  project: Hammer,
  live: Radio
};
function LessonIcon({ type, size = 18, className }) {
  const Icon = LESSON_ICON[type];
  return <Icon size={size} className={className} />;
}
export {
  LESSON_ICON,
  LessonIcon
};
