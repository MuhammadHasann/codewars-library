export const factorial = (n: number): number =>
  Array.from({ length: n }, (_, i) => i + 1).reduce(
    (result, value) => result * value,
    1,
  );
