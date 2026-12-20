export const clean = <T>(arr: T[]): T[] => arr.filter((_, i) => i in arr);
