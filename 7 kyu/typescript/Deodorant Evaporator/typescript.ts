export const evaporator = (
  content: number,
  evapPerDay: number,
  threshold: number,
): number => {
  let days = 0;
  let remaining = 100;

  while (remaining > threshold) {
    remaining *= 1 - evapPerDay / 100;
    days++;
  }

  return days;
};
