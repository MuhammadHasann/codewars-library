export const heavyMetalUmlauts = (str: string): string =>
  str.replace(
    /[AEIOUYaeiouy]/g,
    (c) => "ÄËÏÖÜŸäëïöüÿ"["AEIOUYaeiouy".indexOf(c)],
  );
