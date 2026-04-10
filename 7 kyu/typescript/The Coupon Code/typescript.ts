export const checkCoupon = (
  e: string,
  c: string,
  cur: string,
  exp: string,
): boolean => e === c && new Date(cur) <= new Date(exp);
