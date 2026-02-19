export const incrementer = (nums: number[]): number[] =>
  nums.map((item, i) => (item + i + 1) % 10);
