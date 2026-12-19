// Restrained, editorial motion presets (compositor-friendly transform & opacity only)

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const sectionReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EDITORIAL_EASE },
  },
};

export const staggerGrid = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const staggerCard = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EDITORIAL_EASE },
  },
};

export const subtleLift = {
  y: -3,
  transition: { duration: 0.22, ease: EDITORIAL_EASE },
};

export const DEFAULT_VIEWPORT = { once: true, amount: 0.14 };
