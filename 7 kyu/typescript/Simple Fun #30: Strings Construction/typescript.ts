export const stringsConstruction = (A: string, B: string): number =>
  Math.min(
    ...[...new Set(A)].map(
      (c) =>
        [...B].filter((x) => x === c).length /
        [...A].filter((x) => x === c).length,
    ),
  ) | 0;
