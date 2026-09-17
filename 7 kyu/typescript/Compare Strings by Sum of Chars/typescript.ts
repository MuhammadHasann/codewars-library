export const compare = (s1: string | null, s2: string | null): boolean => {
  const value = (s: string | null): number =>
    !s || !/^[a-z]+$/i.test(s)
      ? 0
      : [...s.toUpperCase()].reduce((sum, c) => sum + c.charCodeAt(0), 0);

  return value(s1) === value(s2);
};
