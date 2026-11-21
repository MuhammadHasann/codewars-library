export const to24hourtime = (
  hour: number,
  minute: number,
  period: string,
): string =>
  `${String((hour % 12) + (period === "pm" ? 12 : 0)).padStart(2, "0")}${String(minute).padStart(2, "0")}`;
