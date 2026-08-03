const m: Record<string, string> = {
  G: "A",
  A: "G",
  g: "a",
  a: "g",
  D: "E",
  E: "D",
  d: "e",
  e: "d",
  R: "Y",
  Y: "R",
  r: "y",
  y: "r",
  P: "O",
  O: "P",
  p: "o",
  o: "p",
  L: "U",
  U: "L",
  l: "u",
  u: "l",
  K: "I",
  I: "K",
  k: "i",
  i: "k",
};

export const encode = (s: string): string =>
  [...s].map((c) => m[c] || c).join("");
export const decode = (s: string): string =>
  [...s].map((c) => m[c] || c).join("");
