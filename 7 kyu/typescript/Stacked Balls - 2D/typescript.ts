export const stackHeight2d = (layers: number): number =>
  layers === 0 ? 0 : 1 + (layers - 1) * (Math.sqrt(3) / 2);
