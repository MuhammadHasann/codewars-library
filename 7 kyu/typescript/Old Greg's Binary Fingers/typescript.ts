export const binaryFingers = (binary: string): string[] =>
  binary
    .split("")
    .reverse()
    .map((digit, index) =>
      digit === "1"
        ? ["Thumb", "Index", "Middle", "Ring", "Pinkie"][index]
        : null,
    )
    .filter((finger): finger is string => finger !== null)
    .reverse();
