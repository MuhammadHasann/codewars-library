export const mainDiagonalProduct = (mat: number[][]): number =>
  mat.reduce((product, row, index) => product * row[index], 1);
