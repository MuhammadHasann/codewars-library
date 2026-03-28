export const mxdiflg = (a1: string[], a2: string[]): number =>
  !a1.length || !a2.length
    ? -1
    : Math.max(
        Math.max(...a1.map((s) => s.length)) -
          Math.min(...a2.map((s) => s.length)),
        Math.max(...a2.map((s) => s.length)) -
          Math.min(...a1.map((s) => s.length)),
      );
