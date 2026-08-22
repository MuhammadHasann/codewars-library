export const collision = (
  x1: number,
  y1: number,
  radius1: number,
  x2: number,
  y2: number,
  radius2: number,
): boolean => (x2 - x1) ** 2 + (y2 - y1) ** 2 <= (radius1 + radius2) ** 2;
