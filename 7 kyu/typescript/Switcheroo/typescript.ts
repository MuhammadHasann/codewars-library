export const switcheroo = (x: string): string =>
  x.replace(/[ab]/g, (c) => (c === "a" ? "b" : "a"));
