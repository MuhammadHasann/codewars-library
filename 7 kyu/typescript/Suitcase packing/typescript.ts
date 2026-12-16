export const fitIn = (a: number, b: number, c: number, d: number): boolean =>
  Math.max(c, d) >= a + b && Math.min(c, d) >= Math.max(a, b);
