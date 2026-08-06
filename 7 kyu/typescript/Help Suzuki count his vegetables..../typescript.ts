const veg = new Set([
  "cabbage",
  "carrot",
  "celery",
  "cucumber",
  "mushroom",
  "onion",
  "pepper",
  "potato",
  "tofu",
  "turnip",
]);

export const countVegetables = (s: string): [number, string][] =>
  Object.entries(
    s
      .split(" ")
      .reduce(
        (a, v) => (veg.has(v) && (a[v] = (a[v] || 0) + 1), a),
        {} as Record<string, number>,
      ),
  )
    .map(([k, v]) => [v, k] as [number, string])
    .sort((a, b) => b[0] - a[0] || b[1].localeCompare(a[1]));
