export const height = (n: number): string =>
  (2000000 * ((1 - (1 / 2.5) ** (n + 1)) / (1 - 1 / 2.5))).toFixed(3);
