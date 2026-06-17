export const polydivisible = (n: number): boolean =>
  n
    .toString()
    .split("")
    .every(
      (_, index, digits) =>
        Number(digits.slice(0, index + 1).join("")) % (index + 1) === 0,
    );
