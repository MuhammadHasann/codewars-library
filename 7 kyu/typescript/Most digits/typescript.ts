export class Kata {
  static findLongest(array: number[]): number {
    return array.reduce((a, b) =>
      String(b).length > String(a).length ? b : a,
    );
  }
}
