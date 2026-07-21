export const hexWordSum = (s: string): number =>
  s.split(" ").reduce((sum, w) => {
    w = w.replace(/O/g, "0").replace(/S/g, "5");
    return sum + (/^[0-9A-F]+$/.test(w) ? parseInt(w, 16) : 0);
  }, 0);
