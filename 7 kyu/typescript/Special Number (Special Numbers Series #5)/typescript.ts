export const specialNumber = (n: number): string =>
  /^[0-5]+$/.test(`${n}`) ? "Special!!" : "NOT!!";
