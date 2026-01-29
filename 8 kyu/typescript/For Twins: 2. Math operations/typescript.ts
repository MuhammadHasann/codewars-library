export const iceBrickVolume = (
  radius: number,
  bottleLength: number,
  rimLength: number,
): number => 2 * radius * radius * (bottleLength - rimLength);
