export const gps = (s: number, x: number[]): number => {
  if (x.length <= 1) return 0;

  let max = 0;

  for (let i = 1; i < x.length; i++) {
    const delta = x[i] - x[i - 1];
    const speed = (3600 * delta) / s;

    if (speed > max) max = speed;
  }

  return Math.floor(max);
};
