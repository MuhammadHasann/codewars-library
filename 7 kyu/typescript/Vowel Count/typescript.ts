export class Kata {
  static getCount(str: string): number {
    return str
      .split("")
      .filter((item) => ["a", "i", "u", "e", "o"].includes(item)).length;
  }
}
