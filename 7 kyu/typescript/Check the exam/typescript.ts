export const checkExam = (array1: string[], array2: string[]): number =>
  Math.max(
    0,
    array2.reduce(
      (score, ans, i) => score + (ans === array1[i] ? 4 : ans === "" ? 0 : -1),
      0,
    ),
  );
