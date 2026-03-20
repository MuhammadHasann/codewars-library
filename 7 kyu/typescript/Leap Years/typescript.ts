export const isLeap = (y: number): boolean =>
  y % 400 === 0 || (y % 4 === 0 && y % 100 !== 0);
