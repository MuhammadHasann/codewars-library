export const splitTheBill = (
  x: Record<string, number>,
): Record<string, number> =>
  Object.fromEntries(
    Object.entries(x).map(([k, v]) => [
      k,
      +(
        v -
        Object.values(x).reduce((a, b) => a + b, 0) / Object.keys(x).length
      ).toFixed(2),
    ]),
  );
