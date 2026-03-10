export class Kata {
  static validatePin(pin: string): boolean {
    return /^\d+$/.test(pin) && (pin.length === 4 || pin.length === 6);
  }
}
