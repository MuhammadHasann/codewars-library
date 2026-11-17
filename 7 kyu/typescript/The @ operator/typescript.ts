export const evaluate = (expression: string): bigint | null =>
  expression
    .split("@")
    .map(BigInt)
    .reduce<bigint | null>((result, num, index) => {
      if (index === 0) return num;
      if (result === null || num === 0n) return null;

      return result + num + result - num + result * num + result / num;
    }, null);
