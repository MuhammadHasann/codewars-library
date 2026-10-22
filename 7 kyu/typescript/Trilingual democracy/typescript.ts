export const trilingualDemocracy = (languages: string): string => {
  const counts = new Map<string, number>();

  for (const language of languages) {
    counts.set(language, (counts.get(language) ?? 0) + 1);
  }

  if (counts.size === 1) return languages[0];

  if (counts.size === 2) {
    return [...counts.entries()].find(([, count]) => count === 1)![0];
  }

  return [..."DFIK"].find((language) => !languages.includes(language))!;
};
