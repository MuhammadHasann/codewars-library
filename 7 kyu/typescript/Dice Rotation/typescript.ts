export const rotations = (dice: number[]): number =>
  Math.min(
    ...[1, 2, 3, 4, 5, 6].map((t) =>
      dice.reduce((s, d) => s + (d === t ? 0 : d + t === 7 ? 2 : 1), 0),
    ),
  );
