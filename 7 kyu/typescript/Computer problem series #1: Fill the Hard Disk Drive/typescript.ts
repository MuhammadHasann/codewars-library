export const save = (sizes: number[], hd: number): number => {
  let total = 0;
  let count = 0;

  for (const size of sizes) {
    if (total + size > hd) break;
    total += size;
    count++;
  }

  return count;
};
