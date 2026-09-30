export const rowWeights = (arr: number[]): [number, number] =>
  arr.reduce(
    ([team1, team2], weight, i) =>
      i % 2 === 0 ? [team1 + weight, team2] : [team1, team2 + weight],
    [0, 0] as [number, number],
  );
