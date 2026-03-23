export const sumTwoSmallestNumbers = (numbers: Array<number>): number =>
  numbers
    .sort((a, b) => a - b)
    .filter((_, i) => i <= 1)
    .reduce((acc, curr) => acc + curr, 0);
