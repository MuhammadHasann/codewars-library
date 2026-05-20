export const explode = (s: string): string =>
  s
    .split("")
    .map((item) => item.repeat(Number(item)))
    .join("");
