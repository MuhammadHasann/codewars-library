export const addLetters = (...letters: string[]): string =>
  letters.length === 0
    ? "z"
    : String.fromCharCode(
        ((letters.reduce((sum, letter) => sum + letter.charCodeAt(0) - 96, 0) -
          1) %
          26) +
          97,
      );
