export const addingShifted = (a: number[][], s: number): number[] =>
  a.reduce(
    (r, row, i) => (row.forEach((v, j) => (r[i * s + j] += v)), r),
    Array(a[0].length + s * (a.length - 1)).fill(0),
  );
