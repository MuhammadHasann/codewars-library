export const trim = (str: string, max: number): string =>
  str.length <= max ? str : `${str.slice(0, max <= 3 ? max : max - 3)}...`;
