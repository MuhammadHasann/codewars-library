export const interlockable = (a: bigint, b: bigint): boolean => (a & b) === 0n;
