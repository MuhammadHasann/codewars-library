export const multipleOfIndex = (array: number[]): number[] =>
  array.filter((value, index) => value === 0 || value % index === 0);
