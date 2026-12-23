export const join = (tokens: string | string[], glue = ""): string =>
  typeof tokens === "string" ? tokens : tokens.join(glue);
