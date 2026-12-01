export const f = (
  x: number,
  { a, b, c }: { a: number; b: number; c: number },
): number => [b, c, a][[a, b, c].indexOf(x)];
