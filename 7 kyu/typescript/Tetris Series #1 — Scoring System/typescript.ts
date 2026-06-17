export const getScore = (arr: number[]): number =>
  arr.reduce(
    ({ score, lines }, cleared) => ({
      score:
        score + [0, 40, 100, 300, 1200][cleared] * (Math.floor(lines / 10) + 1),
      lines: lines + cleared,
    }),
    { score: 0, lines: 0 },
  ).score;
