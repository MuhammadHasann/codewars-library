export const isVeryEvenNumber = (n: number): boolean =>
  n < 10
    ? n % 2 === 0
    : isVeryEvenNumber(
        [...String(n)].reduce((sum, digit) => sum + Number(digit), 0),
      );
