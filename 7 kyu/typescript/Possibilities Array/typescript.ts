export const isAllPossibilities = (x: number[]): boolean =>
  x.length > 0 && x.every((_, i) => x.includes(i));
