export const swapAdjacentBits = (n: number): number =>
  ((n & 0x55555555) << 1) | ((n & 0xaaaaaaaa) >>> 1);
