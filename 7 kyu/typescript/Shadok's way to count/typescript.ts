export const shadok = (n: number): string => {
  const digits = ["GA", "BU", "ZO", "MEU"];

  if (n === 0) return "GA";

  let result = "";

  while (n > 0) {
    result = digits[n % 4] + result;
    n = Math.floor(n / 4);
  }

  return result;
};
