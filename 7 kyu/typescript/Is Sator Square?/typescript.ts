export const isSatorSquare = (s: string[][]): boolean =>
  s.every((row, i) =>
    row.every(
      (_, j) =>
        s[i][j] === s[j][i] &&
        s[i][j] === s[s.length - 1 - i][s.length - 1 - j],
    ),
  );
