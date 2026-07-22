export const gracefulTipping = (bill: number): number =>
  ((t, s) => Math.ceil(t / s) * s)(
    bill * 1.15,
    bill * 1.15 < 10 ? 1 : 5 * 10 ** (Math.floor(Math.log10(bill * 1.15)) - 1),
  );
