export const solve = (s: string): number =>
  [...s].reduce(
    ([current, max], c) =>
      "aeiou".includes(c)
        ? [current + 1, Math.max(max, current + 1)]
        : [0, max],
    [0, 0],
  )[1];
