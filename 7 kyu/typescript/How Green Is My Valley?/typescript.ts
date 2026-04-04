export const makeValley = (arr: number[]): number[] => {
  const s = [...arr].sort((a, b) => b - a);
  const left = s.filter((_, i) => i % 2 === 0);
  const right = s.filter((_, i) => i % 2 === 1).reverse();

  return [...left, ...right];
};
