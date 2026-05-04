export const mean = (lst: string[]): [number, string] => {
  const nums = lst.filter((x) => !isNaN(Number(x))).map(Number);
  const chars = lst.filter((x) => isNaN(Number(x)));

  const avg = nums.reduce((a, b) => a + b, 0) / nums.length;

  return [avg, chars.join("")];
};
