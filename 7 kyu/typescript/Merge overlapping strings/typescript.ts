export const mergeStrings = (a: string, b: string): string => {
  const max = Math.min(a.length, b.length);

  for (let i = max; i > 0; i--) {
    if (a.slice(-i) === b.slice(0, i)) {
      return a + b.slice(i);
    }
  }

  return a + b;
};
