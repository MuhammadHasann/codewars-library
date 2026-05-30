export const average = (scores: number[]): number =>
  Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
