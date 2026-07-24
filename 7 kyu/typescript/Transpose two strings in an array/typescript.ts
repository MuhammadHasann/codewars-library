export const transposeTwoStrings = ([a, b]: [string, string]): string =>
  Array.from(
    { length: Math.max(a.length, b.length) },
    (_, i) => `${a[i] || " "} ${b[i] || " "}`,
  ).join("\n");
