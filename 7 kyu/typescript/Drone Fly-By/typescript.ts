export const flyBy = (lamps: string, drone: string): string =>
  lamps
    .split("")
    .map((lamp, i) => (i < drone.length ? "o" : lamp))
    .join("");
