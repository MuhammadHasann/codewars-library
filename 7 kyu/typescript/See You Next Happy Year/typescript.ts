export const nextHappyYear = (year: number): number => {
  while (new Set(`${++year}`).size < 4);
  return year;
};
