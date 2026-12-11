export const pyramid = (n: number): number => {
  let level = 0;

  while (n >= level + 1) n -= ++level;

  return level;
};
