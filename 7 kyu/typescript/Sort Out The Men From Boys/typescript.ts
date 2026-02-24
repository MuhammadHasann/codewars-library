export const menFromBoys = (arr: number[]): number[] =>
  ((u) => [
    ...u.filter((n) => n % 2 === 0).sort((a, b) => a - b),
    ...u.filter((n) => n % 2 !== 0).sort((a, b) => b - a),
  ])([...new Set(arr)]);
