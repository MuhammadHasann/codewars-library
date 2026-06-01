export const calcType = (a: number, b: number, result: number): string =>
  a + b === result
    ? "addition"
    : a - b === result
      ? "subtraction"
      : a * b === result
        ? "multiplication"
        : "division";
