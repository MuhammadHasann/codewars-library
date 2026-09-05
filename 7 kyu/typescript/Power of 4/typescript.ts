export const powerOf4 = (n: unknown): boolean => {
  if (typeof n !== "number" || !Number.isInteger(n) || n <= 0) {
    return false;
  }

  while (n > 1) {
    if (n % 4 !== 0) return false;
    n /= 4;
  }

  return true;
};
