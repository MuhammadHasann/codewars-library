export const cantBeatSoJoin = (arr: number[][]): number[] =>
  arr
    .sort(
      (a, b) =>
        b.reduce((sum, n) => sum + n, 0) - a.reduce((sum, n) => sum + n, 0),
    )
    .flat();
