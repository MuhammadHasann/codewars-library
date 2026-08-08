export const collatz = (n: number): number =>
  n === 1 ? 1 : 1 + collatz(n % 2 === 0 ? n / 2 : n * 3 + 1);
