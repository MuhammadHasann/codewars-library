export const disariumNumber = (n: number): string =>
  [...`${n}`].reduce((s, d, i) => s + (+d) ** (i + 1), 0) === n
    ? "Disarium !!"
    : "Not !!";
