export const hexHash = (code: string): number =>
  [...code]
    .map((char) => char.charCodeAt(0).toString(16))
    .join("")
    .split("")
    .reduce((sum, digit) => sum + (Number(digit) || 0), 0);
