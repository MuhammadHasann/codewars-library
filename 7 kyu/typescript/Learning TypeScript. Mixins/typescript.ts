export class Serializable {
  public serialize(): string {
    return JSON.stringify(this);
  }

  public deserialize(source: string): void {
    Object.assign(this, JSON.parse(source));
  }
}
