export const jumpingNumber = (n: number) => {
  const digits = n.toString();

  for (let i = 0; i < digits.length - 1; i++) {
    if (Math.abs(+digits[i] - +digits[i + 1]) !== 1) {
      return "Not!!";
    }
  }

  return "Jumping!!";
};
