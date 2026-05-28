export const circleArea = (radius: number): number => {
  if (radius <= 0) {
    throw new Error("Radius must be positive");
  }

  return Math.PI * radius ** 2;
};
