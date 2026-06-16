export const pendulum = (values: number[]): number[] =>
  values
    .sort((a, b) => a - b)
    .reduce<
      number[]
    >((result, value, index) => (index % 2 === 0 ? [value, ...result] : [...result, value]), []);
