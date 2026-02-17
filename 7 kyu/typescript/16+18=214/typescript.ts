export const add = (a: number, b: number): number =>
  Number(
    Array.from(
      { length: Math.max(String(a).length, String(b).length) },
      (_, i) =>
        (+String(a).split("").reverse()[i] || 0) +
        (+String(b).split("").reverse()[i] || 0),
    )
      .reverse()
      .join(""),
  );
