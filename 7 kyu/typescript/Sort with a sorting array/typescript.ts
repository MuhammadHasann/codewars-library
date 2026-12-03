export const sort = <T>(array: T[], sortingArray: number[]): T[] => {
  const result = [...array];
  sortingArray.forEach((position, index) => {
    result[position] = array[index];
  });

  return result;
};
