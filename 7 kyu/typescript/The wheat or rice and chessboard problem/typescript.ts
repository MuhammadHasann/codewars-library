export const squaresNeeded = (grains: number): number =>
  grains === 0 ? 0 : Math.ceil(Math.log2(grains + 1));
