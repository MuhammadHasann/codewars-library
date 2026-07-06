export const capitals = (word: string): number[] =>
  [...word].flatMap((c, i) => (/[A-Z]/.test(c) ? [i] : []));
