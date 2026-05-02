export const orderedCount = (text: string): [string, number][] => {
  const map = new Map<string, number>();

  for (const char of text) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  return Array.from(map.entries());
};
