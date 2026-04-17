export const longest = (s1: string, s2: string): string =>
  `${s1 + s2}`
    .split("")
    .sort()
    .reduce((acc, curr) => (acc.includes(curr) ? acc : acc + curr), "");
