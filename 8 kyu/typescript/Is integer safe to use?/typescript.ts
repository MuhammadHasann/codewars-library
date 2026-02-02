export const SafeInteger = (n: number): boolean =>
  Number.isInteger(n) && Number.isSafeInteger(n);
