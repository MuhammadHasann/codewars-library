export const mod256WithoutMod = (n: number): number =>
  n - Math.trunc(n / 256) * 256;
