export const nameFile = (fmt: string, nbr: number, start: number): string[] =>
  !Number.isInteger(nbr) || nbr <= 0 || !Number.isInteger(start)
    ? []
    : Array.from({ length: nbr }, (_, i) =>
        fmt.replaceAll("<index_no>", String(start + i)),
      );
