// the input and output values are in BigInt type
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt
export const queens = (n: bigint): bigint =>
  n < 3n ? 0n : (n - 1n) * (n - 2n);
