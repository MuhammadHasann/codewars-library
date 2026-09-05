export const sortVowels = (s: unknown): string =>
  typeof s !== "string"
    ? ""
    : [...s]
        .map((char) =>
          "aeiou".includes(char.toLowerCase()) ? `|${char}` : `${char}|`,
        )
        .join("\n");
