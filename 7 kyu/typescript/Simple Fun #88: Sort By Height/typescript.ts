export const sortByHeight = (a: number[]): number[] => {
  const p = a.filter((x) => x !== -1).sort((x, y) => x - y);
  let i = 0;

  return a.map((x) => (x === -1 ? -1 : p[i++]));
};
