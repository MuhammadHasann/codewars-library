export const bigToSmall = (arr: number[][]): string =>
  arr
    .flat(2)
    .sort((a, b) => b - a)
    .join(">");
