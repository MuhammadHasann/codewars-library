interface IGeometricFigure {
  area: () => number;
  perimeter: () => number;
}

export class Square implements IGeometricFigure {
  constructor(public side: number) {}

  area = (): number => this.side ** 2;

  perimeter = (): number => 4 * this.side;
}

export class Circle implements IGeometricFigure {
  constructor(public radius: number) {}

  area = (): number => Math.PI * this.radius ** 2;

  perimeter = (): number => 2 * Math.PI * this.radius;
}
