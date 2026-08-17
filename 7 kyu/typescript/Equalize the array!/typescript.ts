export const equalize = (arr: number[]): string[] =>
  arr.map((n) => `${n - arr[0] >= 0 ? "+" : ""}${n - arr[0]}`);
