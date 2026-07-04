export const calc = (x: string): number =>
  (x
    .match(/./g)
    ?.map((c) => c.charCodeAt(0))
    .join("")
    .match(/7/g)?.length || 0) * 6;
