export const cartesianNeighbor = (x: number, y: number): number[][] => {
  const res: number[][] = [];

  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      if (dx || dy) res.push([x + dx, y + dy]);
    }
  }

  return res;
};
