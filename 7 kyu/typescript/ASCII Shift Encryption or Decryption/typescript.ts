export const asciiEncrypt = (str: string): string =>
  [...str]
    .map((char, i) => String.fromCharCode(char.charCodeAt(0) + i))
    .join("");

export const asciiDecrypt = (str: string): string =>
  [...str]
    .map((char, i) => String.fromCharCode(char.charCodeAt(0) - i))
    .join("");
