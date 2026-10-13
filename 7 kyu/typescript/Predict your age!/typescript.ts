export const predictAge = (...ages: number[]): number =>
  Math.floor(Math.sqrt(ages.reduce((sum, age) => sum + age ** 2, 0)) / 2);
