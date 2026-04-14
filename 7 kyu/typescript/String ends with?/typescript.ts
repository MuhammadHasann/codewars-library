export const solution = (str: string, ending: string): boolean =>
  str.slice(-ending.length) === ending || ending === "";
