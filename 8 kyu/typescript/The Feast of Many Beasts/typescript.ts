export const feast = (beast: string, dish: string): boolean =>
  beast.charAt(0) === dish.charAt(0) &&
  beast.charAt(beast.length - 1) === dish.charAt(dish.length - 1);
