export const pattern = (n: number): string =>
  n < 1
    ? ""
    : Array.from({ length: n }, (_, i) => String(i + 1).repeat(i + 1)).join(
        "\n",
      );
