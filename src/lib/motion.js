export const EASE = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
  curtain: [0.76, 0, 0.24, 1],
};

export const DUR = { micro: 0.2, ui: 0.35, reveal: 0.6, hero: 0.9 };

// Never let one group take longer than maxTotal seconds to finish staggering.
export const capStep = (count, step = 0.07, maxTotal = 0.6) =>
  Math.min(step, maxTotal / Math.max(count - 1, 1));
