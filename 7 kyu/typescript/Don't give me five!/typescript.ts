export const dontGiveMeFive = (start: number, end: number): number =>
  Array.from({ length: end - start + 1 }, (_, i) => i + start).filter(
    (n) => !n.toString().includes("5"),
  ).length;
