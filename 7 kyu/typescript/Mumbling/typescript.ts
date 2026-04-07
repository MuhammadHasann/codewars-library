export const accum = (s: string): string =>
  s
    .toLowerCase()
    .split("")
    .map((item, i) => item.toUpperCase() + item.repeat(i))
    .join("-");
