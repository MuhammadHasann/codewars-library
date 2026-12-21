export interface ICuboid {
  length: number;
  surfaceArea: number;
  volume: number;
}

export class Cube implements ICuboid {
  constructor(public length: number) {}

  get surfaceArea(): number {
    return 6 * this.length ** 2;
  }

  set surfaceArea(value: number) {
    this.length = Math.sqrt(value / 6);
  }

  get volume(): number {
    return this.length ** 3;
  }

  set volume(value: number) {
    this.length = Math.cbrt(value);
  }
}
