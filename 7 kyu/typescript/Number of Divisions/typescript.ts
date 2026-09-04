export const divisions = (n: number, m: number): number => {
  let count = 0;

  while (n >= m) {
    n = Math.floor(n / m);
    count++;
  }

  return count;
};
