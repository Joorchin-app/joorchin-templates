/**
 * Shared optical & editorial motion presets for Monograph Atelier.
 * Matches `--ease-atelier: cubic-bezier(0.22, 1, 0.36, 1)` in atelier.css.
 * Uses GPU-composited properties only (transform, opacity, clip-path).
 */

export const ATELIER_EASE = [0.22, 1, 0.36, 1];

export const ATELIER_VIEWPORT = {
  once: true,
  amount: 0.14,
};

export const plateReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: Math.min(index * 0.06, 0.36),
      ease: ATELIER_EASE,
    },
  }),
};

export const shutterSwap = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: ATELIER_EASE },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.18, ease: ATELIER_EASE },
  },
};

export const sectionHeaderReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: ATELIER_EASE },
  },
};

export const ledgerRowReveal = {
  hidden: { opacity: 0, y: 12 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: Math.min(index * 0.05, 0.3),
      ease: ATELIER_EASE,
    },
  }),
};
