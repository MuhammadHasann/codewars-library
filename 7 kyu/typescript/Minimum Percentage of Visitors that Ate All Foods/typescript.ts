export const minimumPercentage = (foods: number[]): number =>
  Math.max(0, foods.reduce((a, b) => a + b, 0) - (foods.length - 1) * 100);
