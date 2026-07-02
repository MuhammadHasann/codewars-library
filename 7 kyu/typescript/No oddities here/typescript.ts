export const noOdds = (values: number[]): number[] =>
  values.filter((n) => !(n % 2));
