export const sortByValueAndIndex = (array: number[]): number[] =>
  array
    .map((value, index) => [value, value * (index + 1)] as [number, number])
    .sort((a, b) => a[1] - b[1])
    .map(([value]) => value);
