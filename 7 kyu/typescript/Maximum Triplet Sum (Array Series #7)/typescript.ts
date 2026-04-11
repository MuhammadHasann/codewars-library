export const maxTriSum = (arr: number[]): number =>
  [...new Set(arr)]
    .sort((a, b) => b - a)
    .slice(0, 3)
    .reduce((a, b) => a + b, 0);
