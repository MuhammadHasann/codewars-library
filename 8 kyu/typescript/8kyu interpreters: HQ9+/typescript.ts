export const HQ9 = (code: string): string | undefined => {
  if (code === "H") return "Hello World!";
  if (code === "Q") return code;
  if (code !== "9") return undefined;

  return [
    ...Array.from({ length: 99 }, (_, i) => {
      const n = 99 - i;
      const current = n === 1 ? "bottle" : "bottles";
      const next =
        n === 2 ? "1 bottle" : n === 1 ? "no more bottles" : `${n - 1} bottles`;

      return `${n} ${current} of beer on the wall, ${n} ${current} of beer.\nTake one down and pass it around, ${next} of beer on the wall.`;
    }),
    "No more bottles of beer on the wall, no more bottles of beer.\nGo to the store and buy some more, 99 bottles of beer on the wall.",
  ].join("\n");
};
