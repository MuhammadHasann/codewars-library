export const flattenAndSort = (array: number[][]): number[] =>
  array.flat().sort((a, b) => a - b);
