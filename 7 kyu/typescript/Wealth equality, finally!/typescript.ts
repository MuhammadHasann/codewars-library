export const redistributeWealth = (wealth: number[]): void => {
  const average = wealth.reduce((sum, value) => sum + value, 0) / wealth.length;
  wealth.fill(average);
};
