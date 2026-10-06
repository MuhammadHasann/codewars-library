export const mygcd = (x: number, y: number): number =>
  y === 0 ? x : mygcd(y, x % y);
