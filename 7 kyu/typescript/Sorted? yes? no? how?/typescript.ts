export const isSortedAndHow = (a: number[]): string =>
  a.every((v, i) => i === 0 || v >= a[i - 1])
    ? "yes, ascending"
    : a.every((v, i) => i === 0 || v <= a[i - 1])
      ? "yes, descending"
      : "no";
