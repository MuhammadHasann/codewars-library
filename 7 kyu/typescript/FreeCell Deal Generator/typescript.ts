const DECK = [
  "AC",
  "AD",
  "AH",
  "AS",
  "2C",
  "2D",
  "2H",
  "2S",
  "3C",
  "3D",
  "3H",
  "3S",
  "4C",
  "4D",
  "4H",
  "4S",
  "5C",
  "5D",
  "5H",
  "5S",
  "6C",
  "6D",
  "6H",
  "6S",
  "7C",
  "7D",
  "7H",
  "7S",
  "8C",
  "8D",
  "8H",
  "8S",
  "9C",
  "9D",
  "9H",
  "9S",
  "TC",
  "TD",
  "TH",
  "TS",
  "JC",
  "JD",
  "JH",
  "JS",
  "QC",
  "QD",
  "QH",
  "QS",
  "KC",
  "KD",
  "KH",
  "KS",
];

export const deal = (n: number): string[] => {
  let state = n;
  const deck = [...DECK];
  const result: string[] = [];

  while (deck.length > 0) {
    state = (state * 214013 + 2531011) % 2 ** 31;

    const index = Math.floor(state / 2 ** 16) % deck.length;
    const lastIndex = deck.length - 1;

    result.push(deck[index]);

    deck[index] = deck[lastIndex];
    deck.pop();
  }

  return result;
};
