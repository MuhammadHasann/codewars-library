export const calculateYears = (
  principal: number,
  interest: number,
  tax: number,
  desired: number,
): number => {
  let years = 0;

  while (principal < desired) {
    principal += principal * interest * (1 - tax);
    years++;
  }

  return years;
};
