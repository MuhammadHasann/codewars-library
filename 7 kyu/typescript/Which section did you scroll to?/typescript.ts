export const getSectionId = (scrollY: number, sizes: number[]): number =>
  ((total) => sizes.findIndex((size) => scrollY < (total += size)))(0);
