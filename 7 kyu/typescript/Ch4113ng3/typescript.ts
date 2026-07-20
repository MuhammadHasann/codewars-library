export const nerdify = (txt: string): string =>
  txt.replace(
    /[aAeEl]/g,
    (c) => ({ a: "4", A: "4", e: "3", E: "3", l: "1" })[c]!,
  );
