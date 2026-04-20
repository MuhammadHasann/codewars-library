export const nthSmallest = (arr: number[], n: number): number =>
  [...arr].sort((a, b) => a - b)[n - 1];
