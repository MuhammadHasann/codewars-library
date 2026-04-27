export const dative = (word: string): string => {
  const front = "eéiíöőüű";

  for (const ch of [...word].reverse()) {
    if ("aáoóuú".includes(ch)) return word + "nak";
    if (front.includes(ch)) return word + "nek";
  }

  return word;
};
