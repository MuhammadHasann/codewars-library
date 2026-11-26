export const theVar = (s: string): number =>
  s.split("+").reduce((sum, char) => sum + char.charCodeAt(0) - 96, 0);
