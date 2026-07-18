export const strongNumber = (n: number): string =>
  [...`${n}`].reduce(
    (s, d) => s + [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880][+d],
    0,
  ) === n
    ? "STRONG!!!!"
    : "Not Strong !!";
