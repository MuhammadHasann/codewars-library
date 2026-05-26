export class Warrior {
  constructor(
    public name: string,
    public health = 100,
  ) {}

  strike = (enemy: Warrior, swings: number): void => {
    enemy.health -= swings * 10;
  };
}
