import courseFigma from "./course-figma.jpg";
import courseHtmlCss from "./course-html-css.jpg";
import courseJavascript from "./course-javascript.jpg";
import coursePython from "./course-python.jpg";
import courseSql from "./course-sql.jpg";
import courseUx from "./course-ux.jpg";
import hero from "./hero.jpg";
import pathData from "./path-data.jpg";
import pathUx from "./path-ux.jpg";
import pathWeb from "./path-web.jpg";

/** Bundled copies of the declared images, keyed by file name under `public/images/`. */
const files: Record<string, string> = {
  "course-figma.jpg": courseFigma,
  "course-html-css.jpg": courseHtmlCss,
  "course-javascript.jpg": courseJavascript,
  "course-python.jpg": coursePython,
  "course-sql.jpg": courseSql,
  "course-ux.jpg": courseUx,
  "hero.jpg": hero,
  "path-data.jpg": pathData,
  "path-ux.jpg": pathUx,
  "path-web.jpg": pathWeb,
};

export default files;
