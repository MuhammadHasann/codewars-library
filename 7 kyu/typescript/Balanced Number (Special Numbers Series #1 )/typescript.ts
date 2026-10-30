export const balancedNum = (number: number): string => {
  const digits = String(number);
  const length = digits.length;

  const middleStart = Math.floor((length - 1) / 2);
  const middleEnd = Math.floor(length / 2);

  const left = digits.slice(0, middleStart);
  const right = digits.slice(middleEnd + 1);

  const sum = (str: string): number =>
    [...str].reduce((total, digit) => total + Number(digit), 0);

  return sum(left) === sum(right) ? "Balanced" : "Not Balanced";
};
