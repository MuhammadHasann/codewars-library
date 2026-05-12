export const blowCandles = (str: string): number => {
  const candles = str.split("").map(Number);
  let blows = 0;
  let index = 0;

  while (index < candles.length) {
    while (index < candles.length && candles[index] === 0) {
      index++;
    }

    if (index >= candles.length) break;

    for (let i = index; i < index + 3 && i < candles.length; i++) {
      if (candles[i] > 0) {
        candles[i]--;
      }
    }

    blows++;
  }

  return blows;
};
