export const bestFriend = (
  str: string,
  letter: string,
  nextLetter: string,
): boolean =>
  [...str].every(
    (char, index) => char !== letter || str[index + 1] === nextLetter,
  );
