export const lastSurvivor = (str: string, arr: number[]): string => {
  const chars = [...str];

  for (const index of arr) {
    chars.splice(index, 1);
  }

  return chars[0];
};
