export const wordPattern = (word: string): string => {
  const map = new Map<string, number>();

  return [...word.toLowerCase()]
    .map((char) => {
      if (!map.has(char)) map.set(char, map.size);
      return map.get(char);
    })
    .join(".");
};
