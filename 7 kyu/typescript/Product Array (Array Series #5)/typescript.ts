export const productArray = (numbers: number[]): number[] =>
  numbers.map(
    (num) => numbers.reduce((total, value) => total * value, 1) / num,
  );
