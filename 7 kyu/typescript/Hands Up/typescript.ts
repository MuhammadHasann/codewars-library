export const getPositions = (step: number): number[] =>
  [0, 1, 2].map((i) => Math.floor(step / 3 ** i) % 3);
