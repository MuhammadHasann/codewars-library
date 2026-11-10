export const minSum = (arr: number[]): number =>
  arr
    .sort((a, b) => a - b)
    .reduce((sum, num, i) => sum + num * arr[arr.length - 1 - i], 0) / 2;
