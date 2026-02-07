export const solution = (a: number, b: number): [number, number] => {
  while (b - a <= a) {
    [a, b] = [b - a, a];
  }

  return [a, b];
};
