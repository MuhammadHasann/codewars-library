export class Kata {
  static dnaStrand(dna: string) {
    return dna
      .split("")
      .map((item: string) =>
        item === "A" ? "T" : item === "T" ? "A" : item === "G" ? "C" : "G",
      )
      .join("");
  }
}
