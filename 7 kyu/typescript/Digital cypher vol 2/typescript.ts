export const decode = (code: number[], key: number): string =>
  code
    .map((n, i) =>
      String.fromCharCode(96 + n - +String(key)[i % String(key).length]),
    )
    .join("");
