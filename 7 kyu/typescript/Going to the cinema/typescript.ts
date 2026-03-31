export const movie = (card: number, ticket: number, perc: number): number => {
  let n = 0,
    a = 0,
    b = card,
    t = ticket * perc;

  while (Math.ceil(b) >= a) {
    n++;
    a += ticket;
    b += t;
    t *= perc;
  }

  return n;
};
