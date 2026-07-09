export const dropWhile = <T>(arr: T[], pred: (x: T) => boolean): T[] =>
  arr
    .slice(
      Math.max(
        0,
        arr.findIndex((x) => !pred(x)),
      ),
    )
    .filter((_, i) => arr.findIndex((x) => !pred(x)) >= 0);
