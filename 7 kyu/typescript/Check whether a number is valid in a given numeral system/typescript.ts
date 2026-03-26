export const validateBase = (num: string, base: number): boolean =>
  num.split("").every((ch) => {
    const value = parseInt(ch, 36);
    return !isNaN(value) && value < base;
  });
