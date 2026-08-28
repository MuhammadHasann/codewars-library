export const intRac = (n: number, guess: number): number => {
  let count = 1;

  while (true) {
    const next = Math.floor((guess + n / guess) / 2);

    if (Math.abs(guess - next) < 1) return count;

    guess = next;
    count++;
  }
};
