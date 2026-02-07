export class Kata {
  static disemvowel(str: string): string {
    return str
      .split("")
      .filter((item) => !["a", "e", "i", "o", "u"].includes(item.toLowerCase()))
      .join("");
  }
}
