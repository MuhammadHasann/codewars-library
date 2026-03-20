export const spinningRings = (innerMax: number, outerMax: number): number => {
  let inner = 0;
  let outer = 0;
  let moves = 0;

  const innerSize = innerMax + 1;
  const outerSize = outerMax + 1;

  while (true) {
    moves++;

    inner = (inner - 1 + innerSize) % innerSize;
    outer = (outer + 1) % outerSize;

    if (inner === outer) {
      return moves;
    }
  }
};
