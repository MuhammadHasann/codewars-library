export const trailingZeros = (n: number): number =>
  (n & -n).toString(2).length - 1;
