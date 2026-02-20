export class Kata {
  static highAndLow(numbers: string): string {
    return ((arr) => `${Math.max(...arr)} ${Math.min(...arr)}`)(
      numbers.split(" ").map(Number),
    );
  }
}
