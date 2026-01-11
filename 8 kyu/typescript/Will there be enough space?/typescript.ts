export const enough = (cap: number, on: number, wait: number): number =>
  on + wait > cap ? on + wait - cap : 0;
