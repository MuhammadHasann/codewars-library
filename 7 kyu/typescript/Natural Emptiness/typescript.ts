export const repSet = (n: number): any[] =>
  n === 0 ? [] : [...repSet(n - 1), repSet(n - 1)];
