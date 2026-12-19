export const absentVowel = (str: string): number =>
  [..."aeiou"].findIndex((vowel) => !str.includes(vowel));
