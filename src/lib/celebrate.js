/**
 * کانفتی سبک برای لحظه‌های خوشایند (پاس شدن چک) — بدون وابستگی، بدون canvas.
 * در حالت کاهش حرکت کاری انجام نمی‌دهد.
 */

const COLORS = ["#00704f", "#0b8a61", "#2fa77b", "#0b1a33", "#ef3b33", "#f5a524"];

export function celebrate({ count = 70, origin } = {}) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const layer = document.createElement("div");
  layer.className = "cv-confetti";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  const ox = origin?.x ?? window.innerWidth / 2;
  const oy = origin?.y ?? window.innerHeight * 0.35;
  let finished = 0;

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("i");
    const isStar = i % 9 === 0;
    const size = isStar ? 14 : 6 + Math.random() * 6;
    piece.style.width = `${size}px`;
    piece.style.height = `${isStar ? size : size * (0.4 + Math.random() * 0.6)}px`;
    piece.style.background = isStar ? "#ef3b33" : COLORS[i % COLORS.length];
    piece.style.borderRadius = isStar ? "0" : Math.random() > 0.5 ? "999px" : "2px";
    if (isStar) {
      piece.style.clipPath =
        "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
    }
    layer.appendChild(piece);

    const angle = Math.random() * Math.PI * 2;
    const velocity = 180 + Math.random() * 260;
    const dx = Math.cos(angle) * velocity;
    const dy = Math.sin(angle) * velocity - 220;
    const rotate = (Math.random() - 0.5) * 900;
    const duration = 1100 + Math.random() * 900;

    const anim = piece.animate(
      [
        { transform: `translate(${ox}px, ${oy}px) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${ox + dx * 0.7}px, ${oy + dy * 0.7}px) rotate(${rotate * 0.6}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${ox + dx}px, ${oy + dy + 520}px) rotate(${rotate}deg)`, opacity: 0 },
      ],
      { duration, easing: "cubic-bezier(.2,.7,.4,1)", fill: "forwards" },
    );
    anim.onfinish = () => {
      finished += 1;
      if (finished >= count) layer.remove();
    };
  }
  // ضمانت پاکسازی حتی اگر onfinish اجرا نشود
  window.setTimeout(() => layer.remove(), 3500);
}

export default celebrate;
