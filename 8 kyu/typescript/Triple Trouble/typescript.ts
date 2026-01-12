export const tripleTrouble = (
  one: string,
  two: string,
  three: string
): string =>
  Array.from(
    { length: one.length },
    (_, i) => one.charAt(i) + two.charAt(i) + three.charAt(i)
  ).join("");
