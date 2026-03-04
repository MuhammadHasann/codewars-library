export const change = (s: string): string =>
  [..."abcdefghijklmnopqrstuvwxyz"]
    .map((c) => (s.toLowerCase().includes(c) ? "1" : "0"))
    .join("");
