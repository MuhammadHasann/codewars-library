export const checkParity = (parity: "even" | "odd", bin: string): number => {
  const onesCount = [...bin].filter((bit) => bit === "1").length;
  const isEven = onesCount % 2 === 0;

  return (parity === "even" ? isEven : !isEven) ? 0 : 1;
};
