type MysteryFunction = (x: number) => number;

export const findMysteryEquation = (
  func: MysteryFunction,
): [number, number] => [func(1) - func(0), func(0)];
