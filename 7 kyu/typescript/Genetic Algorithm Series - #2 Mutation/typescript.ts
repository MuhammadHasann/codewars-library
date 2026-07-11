export const mutate = (chromosome: string, p: number): string =>
  [...chromosome]
    .map((c) => (Math.random() < p ? (c === "0" ? "1" : "0") : c))
    .join("");
