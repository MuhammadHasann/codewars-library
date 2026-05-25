export const findShort = (s: string): number =>
  s
    .split(" ")
    .map((item) => item.length)
    .sort((a, b) => a - b)[0];
