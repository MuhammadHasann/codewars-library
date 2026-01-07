export const getAverage = (marks: number[]): number =>
  Math.floor(marks.reduce((acc, curr) => acc + curr, 0) / marks.length);
