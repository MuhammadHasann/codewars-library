export const solve = (s: string): string =>
  s.split("").filter((c) => c === c.toUpperCase()).length > s.length / 2
    ? s.toUpperCase()
    : s.toLowerCase();

// Long way
// export const solve = (s: string): string => {
//   const arr = s
//     .split("")
//     .map((item) => (item === item.toUpperCase() ? "upper" : "lower"));

//   const upper = arr.filter((item) => item === "upper");
//   const lower = arr.filter((item) => item === "lower");

//   return lower.length >= upper.length ? s.toLowerCase() : s.toUpperCase();
// };
