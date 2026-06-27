export const SeriesSum = (n: number): string =>
  [...Array(n)].reduce((sum, _, i) => sum + 1 / (3 * i + 1), 0).toFixed(2);
