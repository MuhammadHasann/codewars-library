export const countLettersAndDigits = (input: string): number =>
  (input.match(/[a-z0-9]/gi) || []).length;
