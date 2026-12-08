export const toQueryString = (obj: Record<string, any>): string =>
  Object.entries(obj)
    .flatMap(([key, value]) =>
      (Array.isArray(value) ? value : [value]).map((item) => `${key}=${item}`),
    )
    .join("&");
