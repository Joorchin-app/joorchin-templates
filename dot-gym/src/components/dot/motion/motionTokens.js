/* Shared brand motion constants — aligned with site.css tokens */
export const DG_EASE_OUT = [0.23, 1, 0.32, 1];
export const DG_EASE_SNAP = [0.16, 1, 0.3, 1];
export const DG_EASE_IN_OUT = [0.77, 0, 0.175, 1];
export const DG_SPRING_SNAPPY = { type: "spring", stiffness: 360, damping: 30, mass: 0.85 };
export const DG_SPRING_SOFT = { type: "spring", stiffness: 210, damping: 28, mass: 0.95 };
export const DG_SCROLL_SPRING = { stiffness: 120, damping: 24, restDelta: 0.001 };

/* Shared viewport triggers so animations wait until clearly inside view */
export const DG_VIEWPORT = { once: true, amount: 0.25, margin: "0px 0px -72px 0px" };
export const DG_VIEWPORT_TALL = { once: true, amount: 0.14, margin: "0px 0px -56px 0px" };
export const DG_VIEWPORT_ROW = { once: true, amount: 0.2, margin: "0px 0px -48px 0px" };

/**
 * Unequal organic stagger helper so groups read as a wave, never a metronome.
 * Tuned for relaxed, clearly perceptible entrance choreography.
 */
export function asymmetricDelay(index, base = 0.11) {
  let total = 0;
  for (let i = 0; i < index; i += 1) {
    total += base * Math.pow(0.86, Math.min(i, 6));
  }
  return total;
}
