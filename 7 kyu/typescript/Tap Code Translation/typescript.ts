export const tapCodeTranslation = (text: string): string =>
  [...text]
    .map((char) => {
      const index = "abcde fghij lmnop qrstu vwxyz"
        .replaceAll(" ", "")
        .indexOf(char === "k" ? "c" : char);
      return (
        ".".repeat(Math.floor(index / 5) + 1) +
        " " +
        ".".repeat((index % 5) + 1)
      );
    })
    .join(" ");
