export const smaller = (arr: number[]): number[] =>
  arr.map((num, i) => arr.slice(i + 1).filter((value) => value < num).length);
