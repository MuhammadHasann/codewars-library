export const bump = (x: string): string =>
  [...x].filter((char) => char === "n").length <= 15 ? "Woohoo!" : "Car Dead";
