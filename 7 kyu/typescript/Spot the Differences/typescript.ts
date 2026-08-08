export const spot = (a: string, b: string): number[] =>
  [...a].map((c, i) => (c !== b[i] ? i : -1)).filter((i) => i !== -1);
