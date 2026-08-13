export const maxIntChain = (n: number): number =>
  n < 5
    ? -1
    : (Math.floor(n / 2) - +(n % 2 === 0)) *
      (Math.ceil(n / 2) + +(n % 2 === 0));
