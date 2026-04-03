export const findQuarterNotes = (timeSig: string): number | null => {
  const [a, b] = timeSig.split("/").map(Number);

  if (!b || (b & (b - 1)) !== 0) return null;

  return Math.floor((a * 4) / b);
};
