export const tailSwap = (arr: string[]): string[] => {
  const [a, b] = arr.map((x) => x.split(":"));

  return [`${a[0]}:${b[1]}`, `${b[0]}:${a[1]}`];
};
