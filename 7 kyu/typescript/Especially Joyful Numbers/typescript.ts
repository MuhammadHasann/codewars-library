export const numberJoy = (n: number): boolean => {
  const sum = [...String(n)].reduce((total, digit) => total + Number(digit), 0);

  return sum * Number(String(sum).split("").reverse().join("")) === n;
};
