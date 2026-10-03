export const minValue = (values: number[]): number =>
  Number([...new Set(values)].sort((a, b) => a - b).join(""));
