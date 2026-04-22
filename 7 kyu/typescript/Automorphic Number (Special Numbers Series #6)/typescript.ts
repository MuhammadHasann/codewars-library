export const automorphic = (n: number): string =>
  String(n * n).endsWith(String(n)) ? "Automorphic" : "Not!!";
