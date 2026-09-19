export const smallEnough = (a: number[], limit: number): boolean =>
  a.every((n) => n <= limit);
