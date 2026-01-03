export const getGrade = (a: number, b: number, c: number): string => {
  const total = (a + b + c) / 3;

  return total < 60
    ? "F"
    : total < 70
    ? "D"
    : total < 80
    ? "C"
    : total < 90
    ? "B"
    : "A";
};
