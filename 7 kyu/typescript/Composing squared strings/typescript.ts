export const compose = (s1: string, s2: string): string => {
  const arr1 = s1.split("\n");
  const arr2 = s2.split("\n");
  const n = arr1.length;

  const result: string[] = [];

  for (let i = 0; i < n; i++) {
    const left = arr1[i].slice(0, i + 1);
    const right = arr2[n - 1 - i].slice(0, n - i);

    result.push(left + right);
  }

  return result.join("\n");
};
