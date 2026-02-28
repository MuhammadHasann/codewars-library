export const vaporcode = (message: string): string =>
  message.toUpperCase().replace(/\s+/g, "").split("").join("  ");
