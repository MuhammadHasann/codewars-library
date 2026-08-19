export const toIndustrial = (time: number | string): number =>
  Math.round(
    ((typeof time === "string"
      ? time.split(":").reduce((h, m) => +h * 60 + +m, 0)
      : time) /
      60) *
      100,
  ) / 100;

export const toNormal = (time: number): string => {
  const minutes = Math.round(time * 60);
  return `${Math.floor(minutes / 60)}:${(minutes % 60).toString().padStart(2, "0")}`;
};
