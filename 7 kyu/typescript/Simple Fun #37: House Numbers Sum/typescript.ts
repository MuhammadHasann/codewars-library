export const houseNumbersSum = (inputArray: number[]): number =>
  inputArray.slice(0, inputArray.indexOf(0)).reduce((sum, n) => sum + n, 0);
