export const replaceNth = (
  text: string,
  n: number,
  oldValue: string,
  newValue: string,
): string =>
  n <= 0
    ? text
    : ((count) =>
        text
          .split("")
          .map((char) =>
            char === oldValue && ++count % n === 0 ? newValue : char,
          )
          .join(""))(0);
