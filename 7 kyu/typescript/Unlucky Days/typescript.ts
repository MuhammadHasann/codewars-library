export const unluckyDays = (year: number): number =>
  Array.from({ length: 12 }, (_, month) =>
    new Date(year, month, 13).getDay() === 5 ? 1 : 0,
  ).reduce<number>((sum, day) => sum + day, 0);
