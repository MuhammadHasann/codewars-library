export const unflatten = (arr: number[]): (number | number[])[] => {
  const result: (number | number[])[] = [];

  for (let i = 0; i < arr.length; ) {
    result.push(arr[i] < 3 ? arr[i++] : arr.slice(i, (i += arr[i])));
  }

  return result;
};
