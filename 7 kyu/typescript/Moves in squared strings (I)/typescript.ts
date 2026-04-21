export const vertMirror = (s: string): string =>
  s
    .split("\n")
    .map((l) => [...l].reverse().join(""))
    .join("\n");

export const horMirror = (s: string): string =>
  s.split("\n").reverse().join("\n");

export const oper = (f: (s: string) => string, s: string): string => f(s);
