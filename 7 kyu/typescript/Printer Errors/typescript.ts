export const printerError = (s: string): string =>
  `${[...s].filter((c) => c > "m").length}/${s.length}`;
