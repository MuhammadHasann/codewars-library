export const findSquares = (n: number): string => {
  const k = (n - 1) / 2;

  return `${(k + 1) ** 2}-${k ** 2}`;
};
