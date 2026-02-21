export const generateShape = (int: number): string =>
  Array.from({ length: int }, (_, i) => "+".repeat(int)).join("\n");
