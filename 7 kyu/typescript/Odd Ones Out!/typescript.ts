export const oddOnesOut = (nums: number[]): number[] =>
  nums.filter((num) => nums.filter((item) => item === num).length % 2 === 0);
