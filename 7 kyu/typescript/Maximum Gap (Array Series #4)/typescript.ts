export const maxGap = (numbers: number[]): number => {
  const sorted = [...numbers].sort((a, b) => a - b);
  let max = 0;

  for (let i = 1; i < sorted.length; i++) {
    max = Math.max(max, sorted[i] - sorted[i - 1]);
  }

  return max;
};
