export const solution = (start: number, finish: number): number => {
  const d = finish - start;
  return Math.floor(d / 3) + (d % 3 === 0 ? 0 : d % 3 === 1 ? 1 : 2);
};
