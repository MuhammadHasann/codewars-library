export const getNewNotes = (salary: number, bills: number[]): number =>
  Math.max(0, Math.floor((salary - bills.reduce((a, b) => a + b, 0)) / 5));
