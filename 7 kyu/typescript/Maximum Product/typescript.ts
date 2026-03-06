export const adjacentElementsProduct = (arr: number[]): number =>
  Math.max(...arr.slice(0, -1).map((n, i) => n * arr[i + 1]));
