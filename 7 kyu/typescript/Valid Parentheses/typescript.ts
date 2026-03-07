export const validParentheses = (str: string): boolean => {
  let balance = 0;

  for (const char of str) {
    if (char === "(") balance++;
    else balance--;

    if (balance < 0) return false;
  }

  return balance === 0;
};
