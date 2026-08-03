export const minimumSteps = (numbers: number[], value: number): number => {
  numbers.sort((a, b) => a - b);
  let sum = 0,
    i = 0;
  while (sum < value) sum += numbers[i++];
  return i - 1;
};
