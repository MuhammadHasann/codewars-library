export const capitalize = (s: string): string[] => [
  [...s].map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c)).join(""),
  [...s].map((c, i) => (i % 2 !== 0 ? c.toUpperCase() : c)).join(""),
];
