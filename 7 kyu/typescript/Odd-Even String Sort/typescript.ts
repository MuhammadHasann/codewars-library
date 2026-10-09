export const sortMyString = (s: string): string =>
  [...s].filter((_, i) => i % 2 === 0).join("") +
  " " +
  [...s].filter((_, i) => i % 2 !== 0).join("");
