export const generate = (length: number): string =>
  Array.from({ length }, () => (Math.random() < 0.5 ? "0" : "1")).join("");
