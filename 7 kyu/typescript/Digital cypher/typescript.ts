export const encode = (str: string, key: number): number[] =>
  [...str].map(
    (c, i) => c.charCodeAt(0) - 96 + +String(key)[i % String(key).length],
  );
