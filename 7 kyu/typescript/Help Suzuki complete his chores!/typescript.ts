export const choreAssignment = (chores: number[]): number[] => {
  const sorted = [...chores].sort((a, b) => a - b);

  return sorted
    .slice(0, sorted.length / 2)
    .map((chore, index) => chore + sorted[sorted.length - 1 - index])
    .sort((a, b) => a - b);
};
