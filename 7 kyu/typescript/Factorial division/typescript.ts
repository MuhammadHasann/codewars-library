export const factorialDivision = (n: number, d: number): bigint => {
  let result = 1n;

  for (let i = BigInt(d) + 1n; i <= BigInt(n); i++) {
    result *= i;
  }

  return result;
};
