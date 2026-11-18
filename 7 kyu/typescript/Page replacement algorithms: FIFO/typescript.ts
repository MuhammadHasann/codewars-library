export const fifo = (n: number, referenceList: number[]): number[] => {
  const memory = Array(n).fill(-1);
  let pointer = 0;

  for (const page of referenceList) {
    if (memory.includes(page)) continue;

    memory[pointer] = page;
    pointer = (pointer + 1) % n;
  }

  return memory;
};
