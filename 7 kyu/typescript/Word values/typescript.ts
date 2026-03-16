export const wordValue = (arr: string[]): number[] =>
  arr.map(
    (item, i) =>
      item
        .split("")
        .filter((item) => item !== " ")
        .reduce(
          (acc, curr) => acc + (curr.toLowerCase().charCodeAt(0) - 96),
          0,
        ) *
      (i + 1),
  );
