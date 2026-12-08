export const turn = (current: string, target: string): string =>
  (["N", "E", "S", "W"].indexOf(target) -
    ["N", "E", "S", "W"].indexOf(current) +
    4) %
    4 ===
  1
    ? "right"
    : "left";
