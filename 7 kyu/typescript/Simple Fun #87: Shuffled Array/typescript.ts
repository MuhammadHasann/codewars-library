export const shuffledArray = (arr: number[]): number[] => {
  const sum = arr.reduce((a, b) => a + b, 0) / 2;
  const i = arr.indexOf(sum);

  return arr.filter((_, idx) => idx !== i).sort((a, b) => a - b);
};
