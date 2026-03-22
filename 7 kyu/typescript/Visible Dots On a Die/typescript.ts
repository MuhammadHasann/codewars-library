export const totalAmountVisible = (
  topNum: number,
  numOfSides: number,
): number => {
  const total = (numOfSides * (numOfSides + 1)) / 2;
  const opposite = numOfSides + 1 - topNum;

  return total - opposite;
};
