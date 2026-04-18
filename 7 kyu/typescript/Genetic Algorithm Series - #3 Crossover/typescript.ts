export const crossover = (c1: string, c2: string, i: number): string[] => [
  c1.slice(0, i) + c2.slice(i),
  c2.slice(0, i) + c1.slice(i),
];
