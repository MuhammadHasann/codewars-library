export const newAvg = (arr: number[], newavg: number): number =>
  ((donation) => {
    if (donation <= 0) throw new Error("Expected New Average is too low");
    return donation;
  })(Math.ceil(newavg * (arr.length + 1) - arr.reduce((sum, n) => sum + n, 0)));
