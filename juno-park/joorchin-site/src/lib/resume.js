import { useEffect, useRef, useState } from "react";

/**
 * Builds a two-page résumé as a valid PDF 1.4 document, entirely in the browser,
 * so the "Download résumé" control always produces a real file. The PDF uses the
 * standard fonts, so its content is English (Persian would need font embedding).
 */

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN = { top: 52, right: 56, bottom: 56, left: 56 };
const CONTENT_W = PAGE_W - MARGIN.left - MARGIN.right;
const TOTAL_PAGES = 2;

const INK = [0.106, 0.102, 0.09];
const STONE = [0.4, 0.373, 0.333];
const CLAY = [0.639, 0.314, 0.18];
const RULE = [0.851, 0.82, 0.765];

/** Standard PDF fonts only understand ASCII, so typographic characters are normalised first. */
function toAscii(input) {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2022/g, "-")
    .replace(/\u00b7/g, "|")
    .replace(/[^\x20-\x7E]/g, (char) => char.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))
    .replace(/[^\x20-\x7E]/g, "");
}

function escapeText(input) {
  return toAscii(input).replace(/[\\()]/g, (char) => `\\${char}`);
}

function charWidth(char, font) {
  const scale = font === "F2" ? 1.08 : 1;
  if (char === " ") return 0.278 * scale;
  if (/[0-9]/.test(char)) return 0.556 * scale;
  if (/[A-Z]/.test(char)) return 0.69 * scale;
  if (/[a-z]/.test(char)) return 0.52 * scale;
  if (/[.,'":;|!]/.test(char)) return 0.28 * scale;
  return 0.36 * scale;
}

function measure(text, size, font) {
  let width = 0;
  for (const char of text) width += charWidth(char, font);
  return width * size;
}

function wrap(text, maxWidth, size, font) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && measure(candidate, size, font) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function num(value) {
  return Number(value.toFixed(3)).toString();
}

function buildResume() {
  const pages = [];
  let ops = [];
  let y = MARGIN.top;

  const put = (text, x, baseline, size, font, color) => {
    ops.push({ kind: "text", x, y: baseline, size, font, text, color });
  };

  const footer = () => {
    const baseline = PAGE_H - 30;
    ops.push({ kind: "rect", x: MARGIN.left, y: PAGE_H - 46, w: CONTENT_W, h: 0.7, color: RULE });
    put("Juno Park  -  Resume", MARGIN.left, baseline, 8.5, "F1", STONE);
    const page = `${pages.length + 1} / ${TOTAL_PAGES}`;
    put(page, MARGIN.left + CONTENT_W - measure(page, 8.5, "F1"), baseline, 8.5, "F1", STONE);
  };

  const newPage = () => {
    footer();
    pages.push(ops);
    ops = [];
    y = MARGIN.top;
  };

  const ensure = (needed) => {
    if (y + needed > PAGE_H - MARGIN.bottom - 20) newPage();
  };

  const text = (value, options = {}) => {
    const { size = 10, font = "F1", x = MARGIN.left, color = INK, after = 0 } = options;
    const height = size * 1.36;
    ensure(height);
    const baseline = y + size * 0.92;
    put(value, x, baseline, size, font, color);
    y += height + after;
    return baseline;
  };

  const right = (value, baseline, size, font, color) => {
    put(value, MARGIN.left + CONTENT_W - measure(value, size, font), baseline, size, font, color);
  };

  const rule = (after = 10, color = RULE) => {
    ensure(4 + after);
    ops.push({ kind: "rect", x: MARGIN.left, y: y + 1, w: CONTENT_W, h: 0.7, color });
    y += 3 + after;
  };

  const section = (title) => {
    y += 8;
    rule(9, INK);
    text(title, { size: 8.5, font: "F2", color: CLAY, after: 9 });
  };

  const role = (title, when, organisation) => {
    ensure(46);
    const baseline = text(title, { size: 11.5, font: "F2" });
    right(when, baseline, 9, "F1", STONE);
    text(organisation, { size: 9.5, color: STONE, after: 6 });
  };

  const bullet = (value, size = 10) => {
    const lines = wrap(value, CONTENT_W - 18, size, "F1");
    ensure(lines.length * size * 1.36 + 4);
    lines.forEach((line, index) => {
      const baseline = text(line, { size, x: MARGIN.left + 18 });
      if (index === 0) {
        ops.push({ kind: "rect", x: MARGIN.left + 4, y: baseline - size * 0.62, w: 2.4, h: 2.4, color: CLAY });
      }
    });
    y += 4;
  };

  /* ------------------------------ Page 1 ------------------------------ */
  const nameBaseline = text("JUNO PARK", { size: 25, font: "F2", after: 1 });
  right("Lisbon, Portugal", nameBaseline - 9, 9.5, "F1", STONE);
  text("Designer & Creative Developer", { size: 12.5, font: "F3", color: STONE, after: 7 });
  text("hello@junopark.studio   |   junopark.studio   |   +351 912 345 678   |   linkedin.com/in/junopark", {
    size: 9.5,
    color: STONE,
    after: 10,
  });
  rule(4, INK);

  section("PROFILE");
  [
    "Independent designer and creative developer with nine years of experience taking brands from first sketch to shipped website. I work end to end - identity, interface and front-end code - for studios, founders and small teams who care about craft.",
    "Most projects run eight to twelve weeks. Typical outcomes: a coherent identity, a fast and accessible website, and a system the team can run without me.",
  ].forEach((paragraph) => {
    wrap(paragraph, CONTENT_W, 10, "F1").forEach((line) => text(line, { size: 10 }));
    y += 9;
  });

  section("EXPERIENCE");
  role("Independent Designer & Developer", "2021 - Present", "Lisbon, Portugal  -  self-employed");
  bullet("Brand identity, web and product work for clients in Portugal, Denmark, Germany, the UK and North America.");
  bullet("Selected clients: Fen & Field, Lumen Journal, Harbor Health, Resonance Type, Stillwater Roasters, Atlas Travel Co-op.");
  bullet("Designed and built 24 production websites in React, Next.js and Astro; median Lighthouse performance score of 97.");
  y += 12;

  role("Senior Designer", "2018 - 2021", "Studio Feld  -  Berlin");
  bullet("Led identity and digital projects for cultural, hospitality and publishing clients.");
  bullet("Introduced a shared design-system practice that cut production time on web projects by roughly a third.");
  bullet("Art-directed the print relaunch of Lumen Journal (circulation 18,000).");
  y += 12;

  role("Designer", "2016 - 2018", "Nordlys  -  Copenhagen");
  bullet("Identity, packaging and editorial design across more than twenty client projects.");
  bullet("Ran the studio's internship programme and led weekly typography critiques.");

  newPage();

  /* ------------------------------ Page 2 ------------------------------ */
  text("JUNO PARK", { size: 14, font: "F2", after: 1 });
  text("Resume  -  continued", { size: 9.5, font: "F3", color: STONE, after: 10 });
  y += 2;

  section("SELECTED PROJECTS");
  const project = (name, body) => {
    const indent = measure(`${name}  `, 10, "F2");
    const lines = wrap(body, CONTENT_W - indent, 10, "F1");
    ensure(lines.length * 14 + 6);
    lines.forEach((line, index) => {
      if (index === 0) {
        const baseline = text(line, { size: 10, x: MARGIN.left + indent });
        put(name, MARGIN.left, baseline, 10, "F2", INK);
      } else {
        text(line, { size: 10, x: MARGIN.left + indent });
      }
    });
    y += 8;
  };
  project("Fen & Field", "Brand identity and Shopify store for a ceramics studio. Online revenue up 68% in 90 days.");
  project("Lumen Journal", "Editorial redesign and Next.js build. Time on page up 42%, bounce rate down 31%.");
  project("Harbor Health", "Patient portal and design system. Booking completion from 54% to 91%; WCAG 2.2 AA.");
  project("Resonance Type", "Interactive variable-font specimen. 120,000 visits in launch week.");
  project("Stillwater Coffee", "Label system for a specialty roaster. Stocked by three regional chains within six months.");
  project("Atlas Co-op", "Accessible website for a worker-owned travel co-op. Bookings up 35%; WCAG 2.1 AA.");

  section("SKILLS");
  const skill = (label, body) => {
    const indent = 92;
    const lines = wrap(body, CONTENT_W - indent, 10, "F1");
    ensure(lines.length * 14 + 4);
    lines.forEach((line, index) => {
      if (index === 0) {
        const baseline = text(line, { size: 10, x: MARGIN.left + indent });
        put(label, MARGIN.left, baseline, 9, "F2", INK);
      } else {
        text(line, { size: 10, x: MARGIN.left + indent });
      }
    });
    y += 7;
  };
  skill("Design", "Brand identity, typography, editorial layout, design systems, UX research, art direction");
  skill("Development", "TypeScript, React, Next.js, Astro, Three.js / WebGL, GSAP");
  skill("Tools", "Figma, Sanity, Shopify, GitHub, Adobe InDesign");
  skill("Languages", "English (fluent), Korean (native), Portuguese (conversational)");

  section("EDUCATION");
  role("BA Visual Communication", "2012 - 2016", "Design School Kolding, Denmark");

  section("RECOGNITION");
  bullet("2024  Awwwards Honourable Mention - Resonance Type");
  bullet("2023  CSS Design Awards, Site of the Day - Atlas Travel Co-op");
  bullet("2022  Guest lecturer, Editorial Design - Faculty of Fine Arts, University of Lisbon");
  bullet("2021  Guest speaker, Typography for the Web - Porto Design Week");

  y += 10;
  text("References available on request.", { size: 9, font: "F3", color: STONE });

  footer();
  pages.push(ops);
  return pages;
}

function renderOps(ops) {
  return ops
    .map((op) => {
      const color = `${num(op.color[0])} ${num(op.color[1])} ${num(op.color[2])} rg`;
      if (op.kind === "rect") {
        const top = num(PAGE_H - op.y - op.h);
        return `${color}\n${num(op.x)} ${top} ${num(op.w)} ${num(op.h)} re\nf\n`;
      }
      const baseline = num(PAGE_H - op.y);
      return `${color}\nBT /${op.font} ${num(op.size)} Tf ${num(op.x)} ${baseline} Td (${escapeText(op.text)}) Tj ET\n`;
    })
    .join("");
}

/** Returns the complete PDF document as an ASCII string. */
export function buildResumePdf() {
  const pages = buildResume();
  const firstPageObject = 6;
  const kids = pages.map((_, index) => `${firstPageObject + index * 2} 0 R`).join(" ");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>",
  ];

  pages.forEach((ops, index) => {
    const content = renderOps(ops);
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${firstPageObject + index * 2 + 1} 0 R >>`
    );
    objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
  });

  let output = "%PDF-1.4\n";
  const offsets = [];
  objects.forEach((body, index) => {
    offsets.push(output.length);
    output += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });

  const xrefAt = output.length;
  output += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    output += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  output += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF\n`;
  return output;
}

/** Triggers a browser download of the résumé PDF. */
export function downloadResume() {
  const pdf = buildResumePdf();
  try {
    const blob = new Blob([pdf], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Juno-Park-Resume.pdf";
    anchor.rel = "noopener";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  } catch {
    window.open(`data:application/pdf;base64,${window.btoa(pdf)}`, "_blank", "noopener");
  }
}

/** Download state for buttons: flips to "saved" for a moment after a click. */
export function useResumeDownload() {
  const [downloaded, setDownloaded] = useState(false);
  const timer = useRef(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const download = () => {
    downloadResume();
    setDownloaded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDownloaded(false), 2600);
  };
  return [downloaded, download];
}
