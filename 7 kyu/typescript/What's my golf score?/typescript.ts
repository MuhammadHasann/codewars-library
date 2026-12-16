export const golfScoreCalculator = (par: string, score: string): number =>
  [...score].reduce(
    (total, shots, i) => total + Number(shots) - Number(par[i]),
    0,
  );
