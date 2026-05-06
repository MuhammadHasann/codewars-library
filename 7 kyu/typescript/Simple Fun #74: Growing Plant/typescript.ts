export const growingPlant = (
  upSpeed: number,
  downSpeed: number,
  desiredHeight: number,
): number => {
  if (upSpeed >= desiredHeight) return 1;

  const net = upSpeed - downSpeed;
  const days = Math.ceil((desiredHeight - upSpeed) / net);

  return days + 1;
};
