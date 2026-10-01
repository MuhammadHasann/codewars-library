export const averages = (arr: number[] | null): number[] =>
  arr && arr.length > 1
    ? arr.slice(0, -1).map((n, i) => (n + arr[i + 1]) / 2)
    : [];
