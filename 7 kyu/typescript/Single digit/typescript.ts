export const singleDigit = (n: number): number => {
  while (n >= 10) {
    n = n
      .toString(2)
      .split("")
      .reduce((sum, digit) => sum + Number(digit), 0);
  }

  return n;
};
