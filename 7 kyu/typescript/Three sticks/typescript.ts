export const maxlen = (l1: number, l2: number): number =>
  Math.max(
    Math.max(l1, l2) / 3,
    Math.min(Math.min(l1, l2), Math.max(l1, l2) / 2),
  );
