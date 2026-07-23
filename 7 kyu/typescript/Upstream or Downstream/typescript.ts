export const time = (
  distance: number,
  boatSpeed: number,
  stream: string,
): number =>
  +(
    distance /
    (boatSpeed + (stream.startsWith("Down") ? 1 : -1) * +stream.split(" ")[1])
  ).toFixed(2);
