export const twoOldestAges = (ages: number[]): number[] =>
  ages
    .sort((a, b) => b - a)
    .slice(0, 2)
    .sort((a, b) => a - b);
