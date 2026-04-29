export const divisors = (n: number): number[] | string => {
  const result: number[] = [];

  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      result.push(i);
    }
  }

  return result.length ? result : `${n} is prime`;
};
