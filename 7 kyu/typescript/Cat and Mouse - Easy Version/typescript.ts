export const catMouse = (x: string): string =>
  x.indexOf("m") - x.indexOf("C") <= 4 ? "Caught!" : "Escaped!";
