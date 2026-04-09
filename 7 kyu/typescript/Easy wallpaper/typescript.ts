export const wallpaper = (l: number, w: number, h: number): string => {
  const numbers = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "eleven",
    "twelve",
    "thirteen",
    "fourteen",
    "fifteen",
    "sixteen",
    "seventeen",
    "eighteen",
    "nineteen",
    "twenty",
  ];

  if (l === 0 || w === 0 || h === 0) return "zero";

  const area = 2 * (l + w) * h;
  const total = area * 1.15;
  const rollArea = 5.2;

  const rolls = Math.ceil(total / rollArea);

  return numbers[rolls];
};
