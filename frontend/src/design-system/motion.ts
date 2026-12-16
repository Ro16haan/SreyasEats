/**
 * Motion values for animations written in JavaScript (Motion for React).
 * They mirror the CSS tokens in tokens.css: keep the two in step.
 * Reduced motion is handled once, in App.tsx, by <MotionConfig reducedMotion="user">.
 */
export const duration = { fast: 0.15, base: 0.2, slow: 0.25 } as const;

export const easeStandard = [0.2, 0, 0, 1] as const;

export const spring = { type: "spring", stiffness: 420, damping: 30 } as const;
