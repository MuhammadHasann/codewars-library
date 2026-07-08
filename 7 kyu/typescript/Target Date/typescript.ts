export const dateNbDays = (a0: number, a: number, p: number): string => {
  let days = 0;

  while (a0 < a) {
    a0 += (a0 * p) / 36000;
    days++;
  }

  const date = new Date("2016-01-01");
  date.setDate(date.getDate() + days);

  return date.toISOString().slice(0, 10);
};
