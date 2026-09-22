export const freqSeq = (s: string, sep: string): string =>
  [...s].map((c) => [...s].filter((x) => x === c).length).join(sep);
