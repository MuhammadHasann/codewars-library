export const comparator = (a: string, b: string): number => {
  const order = (s: string) =>
    s.startsWith("On the")
      ? 13
      : s.startsWith("a partridge")
        ? 0
        : Number(s.match(/^\d+/)?.[0]);

  return order(b) - order(a);
};
