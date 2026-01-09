export const powersOfTwo = (n: number): number[] =>
  Array.from({ length: n + 1 }, (_, i) => 2 ** i);
