export const inviteMoreWomen = (L: number[]): boolean =>
  L.reduce((sum, x) => sum + x, 0) > 0;
