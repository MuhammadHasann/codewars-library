const gcd = (a: number, b: number): number => {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }

  return a;
};

export const reduce = (arr: number[]): number[] => {
  const [num, den] = arr;
  const d = gcd(num, den);

  return [num / d, den / d];
};
