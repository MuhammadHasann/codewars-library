export const number = (lines: string[]): string[] =>
  lines.map((line, i) => `${i + 1}: ${line}`);
