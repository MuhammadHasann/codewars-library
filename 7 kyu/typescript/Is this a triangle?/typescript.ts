export const isTriangle = (a: number, b: number, c: number): boolean =>
  Math.min(a, b, c) > 0 && a + b + c > 2 * Math.max(a, b, c);
