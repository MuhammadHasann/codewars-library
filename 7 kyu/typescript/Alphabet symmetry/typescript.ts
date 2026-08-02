export const solve = (arr: string[]): number[] =>
  arr.map(
    (s) =>
      [...s.toLowerCase()].filter((c, i) => c.charCodeAt(0) - 96 === i + 1)
        .length,
  );
