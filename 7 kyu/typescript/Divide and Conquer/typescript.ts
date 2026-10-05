export const divCon = (arr: (number | string)[]): number =>
  arr.reduce<number>(
    (sum, value) => sum + (typeof value === "number" ? value : -Number(value)),
    0,
  );
