export const warnTheSheep = (queue: string[]): string => {
  const rev = queue.reverse();

  if (rev[0] === "wolf") return "Pls go away and stop eating my sheep";

  let i: number = 0;

  while (true) {
    if (rev[i] === "wolf") {
      return `Oi! Sheep number ${i}! You are about to be eaten by a wolf!`;
    }

    i++;
  }
};
