export const counter = (): (() => number) => {
  let count = 0;

  return () => ++count;
};
