export const startSmoking = (bars: number, boxes: number): number => {
  let smoked = (bars * 10 + boxes) * 18;
  let stubs = smoked;

  while (stubs >= 5) {
    const extra = Math.floor(stubs / 5);
    smoked += extra;
    stubs = extra + (stubs % 5);
  }

  return smoked;
};
