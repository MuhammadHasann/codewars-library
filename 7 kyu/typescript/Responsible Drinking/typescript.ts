export const hydrate = (s: string): string =>
  ((n) => `${n} glass${n === 1 ? "" : "es"} of water`)(
    s.split("").reduce((a, c) => a + (/\d/.test(c) ? +c : 0), 0),
  );
