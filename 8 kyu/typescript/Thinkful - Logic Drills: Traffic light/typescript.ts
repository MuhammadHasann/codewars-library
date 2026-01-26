export const updateLight = (current: string): string =>
  current === "green" ? "yellow" : current === "yellow" ? "red" : "green";
