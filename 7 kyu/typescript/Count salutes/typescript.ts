export const countSalutes = (hallway: String): number =>
  [...hallway].reduce(
    ([salutes, right], char) =>
      char === "<"
        ? [salutes + right * 2, right]
        : [salutes, right + (char === ">" ? 1 : 0)],
    [0, 0],
  )[0];
