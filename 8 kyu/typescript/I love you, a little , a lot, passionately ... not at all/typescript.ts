const conf = [
  "I love you",
  "a little",
  "a lot",
  "passionately",
  "madly",
  "not at all",
];

export const howMuchILoveYou = (petals: number): string =>
  conf[(petals - 1) % conf.length];
