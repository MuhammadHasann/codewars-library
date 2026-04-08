export const containAllRots = (strng: string, arr: string[]): boolean =>
  strng === "" ||
  [...strng].every((_, i) => arr.includes(strng.slice(i) + strng.slice(0, i)));
