export const intDiff = (arr: number[], n: number): number =>
  arr.reduce(
    (count, x, i) =>
      count + arr.slice(i + 1).filter((y) => Math.abs(x - y) === n).length,
    0,
  );
