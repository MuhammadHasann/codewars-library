export const multiples = (m: number, n: number): number[] =>
  Array.from({ length: m }, (_, i) => (i + 1) * n);
