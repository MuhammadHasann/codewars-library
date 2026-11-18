export const convert = (input: string): string =>
  input
    .match(/.{2}/g)!
    .map((code) => String.fromCharCode(Number(code)))
    .join("");
