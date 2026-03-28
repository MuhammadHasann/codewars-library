export class G964 {
  public static nbDig(n: number, d: number): number {
    return (
      Array.from({ length: n + 1 }, (_, k) => k * k)
        .join("")
        .split(d.toString()).length - 1
    );
  }
}
