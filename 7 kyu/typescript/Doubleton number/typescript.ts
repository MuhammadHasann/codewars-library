export const doubleton = (n: number): number =>
  [...Array(1e6 - n)]
    .map((_, i) => n + i + 1)
    .find((x) => new Set(String(x)).size === 2)!;
