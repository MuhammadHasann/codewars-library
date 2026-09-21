export const toTime = (s: number): string =>
  `${Math.floor(s / 3600)} hour(s) and ${Math.floor(s / 60) % 60} minute(s)`;
