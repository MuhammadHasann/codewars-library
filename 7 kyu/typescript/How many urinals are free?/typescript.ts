export const getFreeUrinals = (urinals: string): number => {
  if (urinals.includes("11")) return -1;

  let count = 0;
  const stalls = urinals.split("");

  for (let i = 0; i < stalls.length; i++) {
    if (
      stalls[i] === "0" &&
      (i === 0 || stalls[i - 1] === "0") &&
      (i === stalls.length - 1 || stalls[i + 1] === "0")
    ) {
      stalls[i] = "1";
      count++;
    }
  }

  return count;
};
