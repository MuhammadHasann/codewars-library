export const dropCap = (n: string): string =>
  n.replace(/\S+/g, (word) =>
    word.length > 2
      ? word[0].toUpperCase() + word.slice(1).toLowerCase()
      : word,
  );
