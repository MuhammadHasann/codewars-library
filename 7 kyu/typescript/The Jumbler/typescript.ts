export const jumbler = (numbers: number[]): number => {
  let count = 0;
  const arr = [...numbers];

  while (arr[0] !== 0) {
    const value = arr[arr[0]];

    arr.splice(arr[0], 1);
    arr.unshift(value);

    count++;
  }

  return count;
};
