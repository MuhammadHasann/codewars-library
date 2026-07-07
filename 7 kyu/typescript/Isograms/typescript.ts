export const isIsogram = (str: string): boolean =>
  [...str.toLowerCase()].every((c, i, a) => a.indexOf(c) === i);
