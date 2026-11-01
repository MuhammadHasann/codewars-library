export const bitMarch = (n: number): number[][] => {
  const result: number[][] = [];

  for (let i = 8 - n; i >= 0; i--) {
    const step = Array(8).fill(0);

    for (let j = 0; j < n; j++) {
      step[i + j] = 1;
    }

    result.push(step);
  }

  return result;
};
