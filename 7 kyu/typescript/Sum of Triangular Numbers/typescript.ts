export const sumTriangularNumbers = (n: number): number =>
  n < 0 ? 0 : (n * (n + 1) * (n + 2)) / 6;
