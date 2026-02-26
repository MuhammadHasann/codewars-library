export const sumDigits = (n: number): number =>
  Math.abs(n)
    .toString()
    .split("")
    .reduce((acc, curr) => acc + Number(curr), 0);
