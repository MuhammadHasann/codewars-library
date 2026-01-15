export const basicOp = (
  operation: string,
  value1: number,
  value2: number
): number => eval(value1 + operation + value2);
