export const maskify = (cc: string): string =>
  cc.slice(0, -4).replace(/./g, "#") + cc.slice(-4);
