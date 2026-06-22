export const arrayLeaders = (numbers: number[]): number[] =>
  numbers.filter((n, i) => n > numbers.slice(i + 1).reduce((a, b) => a + b, 0));
