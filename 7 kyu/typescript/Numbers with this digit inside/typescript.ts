export const numbersWithDigitInside = (x: number, d: number): number[] =>
  ((a) =>
    a.length
      ? [a.length, a.reduce((s, n) => s + n, 0), a.reduce((p, n) => p * n, 1)]
      : [0, 0, 0])(
    Array.from({ length: x }, (_, i) => i + 1).filter((n) =>
      n.toString().includes(`${d}`),
    ),
  );
