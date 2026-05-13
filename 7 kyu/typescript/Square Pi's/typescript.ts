export const squarePi = (digits: number): number => {
  const pi =
    "31415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679";

  const sum = pi
    .slice(0, digits)
    .split("")
    .reduce((total, digit) => total + Number(digit) ** 2, 0);

  return Math.ceil(Math.sqrt(sum));
};
