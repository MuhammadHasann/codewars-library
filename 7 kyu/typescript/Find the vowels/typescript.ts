export const vowelIndices = (word: string): number[] =>
  [...word].reduce<number[]>((acc, char, i) => {
    if ("aeiouyAEIOUY".includes(char)) acc.push(i + 1);
    return acc;
  }, []);
