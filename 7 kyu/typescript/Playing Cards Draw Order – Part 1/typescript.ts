export const draw = (deck: string[]): string[] => {
  const remainingDeck = [...deck];
  const drawnCards: string[] = [];

  while (remainingDeck.length > 0) {
    drawnCards.push(remainingDeck.shift()!);

    if (remainingDeck.length > 0) {
      remainingDeck.push(remainingDeck.shift()!);
    }
  }

  return drawnCards;
};
