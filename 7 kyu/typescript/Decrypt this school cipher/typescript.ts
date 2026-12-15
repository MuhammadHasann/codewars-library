export const decrypt = (str: string): string =>
  [...str.replace(/'(\d+)'/g, (_, code) => String.fromCharCode(Number(code)))]
    .reverse()
    .join("");
