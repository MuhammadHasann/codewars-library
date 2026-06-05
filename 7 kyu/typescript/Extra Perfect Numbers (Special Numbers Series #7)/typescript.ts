export const extraPerfect = (n: number): number[] =>
  Array.from({ length: Math.ceil(n / 2) }, (_, i) => i * 2 + 1);
