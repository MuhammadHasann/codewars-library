export const tidyNumber = (n: number): boolean =>
  `${n}`.split("").every((d, i, a) => i === 0 || d >= a[i - 1]);
