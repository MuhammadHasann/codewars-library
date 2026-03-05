export const mapVector = (
  vector: [number, number],
  circle1: [number, number, number],
  circle2: [number, number, number],
): [number, number] => {
  const [vx, vy] = vector;
  const [c1x, c1y, r1] = circle1;
  const [c2x, c2y, r2] = circle2;

  const scale = r2 / r1;

  const x = c2x + (vx - c1x) * scale;
  const y = c2y + (vy - c1y) * scale;

  return [Number(x.toFixed(2)), Number(y.toFixed(2))];
};
