export const maxProduct = (numbers: number[], size: number): number =>
  Array.from(
    { length: size },
    (_, i) => numbers.sort((a, b) => b - a)[i],
  ).reduce((acc, curr) => acc * curr, 1);
