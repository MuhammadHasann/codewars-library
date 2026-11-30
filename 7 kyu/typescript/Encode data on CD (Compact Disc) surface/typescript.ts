export const encodeCD = (n: number): string => {
  let current = "P";
  let result = "P";

  for (let i = 0; i < 8; i++) {
    if ((n >> i) & 1) current = current === "P" ? "L" : "P";
    result += current;
  }

  return result;
};
