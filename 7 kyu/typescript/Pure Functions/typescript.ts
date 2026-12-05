type State = { modifier: number };

export const solution = (array: number[], options: State): number[] =>
  array.map((value) => value + 2 * options.modifier);
