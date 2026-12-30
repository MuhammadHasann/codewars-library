export const chromosomeCheck = (sperm: string): string =>
  sperm === "XX"
    ? "Congratulations! You're going to have a daughter."
    : sperm === "XY"
      ? "Congratulations! You're going to have a son."
      : "";
