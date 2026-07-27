export class Dinglemouse {
  constructor(
    public firstName: string,
    public lastName: string,
  ) {}

  getFullName = (): string => `${this.firstName} ${this.lastName}`.trim();
}
