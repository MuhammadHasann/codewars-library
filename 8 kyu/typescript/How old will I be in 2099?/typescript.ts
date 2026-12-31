export const calculateAge = (birth: number, year: number): string => {
  const diff = Math.abs(year - birth);
  const unit = diff === 1 ? "year" : "years";

  return year === birth
    ? "You were born this very year!"
    : year > birth
      ? `You are ${diff} ${unit} old.`
      : `You will be born in ${diff} ${unit}.`;
};
