export const solve = (str: string): number => {
  const maxLength = Math.floor(str.length / 2);

  for (let i = maxLength; i > 0; i--) {
    const prefix = str.slice(0, i);
    const suffix = str.slice(-i);

    if (prefix === suffix) {
      return i;
    }
  }

  return 0;
};
