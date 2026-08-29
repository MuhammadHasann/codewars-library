export const hasSurvived = (
  attackers: number[],
  defenders: number[],
): boolean => {
  const survivors = (a: number[], d: number[]) =>
    a.reduce((count, power, i) => count + (power > (d[i] ?? -1) ? 1 : 0), 0);

  const aSurvivors = survivors(attackers, defenders);
  const dSurvivors = survivors(defenders, attackers);

  return (
    dSurvivors > aSurvivors ||
    (dSurvivors === aSurvivors &&
      defenders.reduce((a, b) => a + b, 0) >=
        attackers.reduce((a, b) => a + b, 0))
  );
};
