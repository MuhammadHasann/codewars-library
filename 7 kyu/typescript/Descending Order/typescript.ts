export const descendingOrder = (n: number): number =>
  Number(
    String(n)
      .split("")
      .sort((a, b) => b.localeCompare(a))
      .join(""),
  );
