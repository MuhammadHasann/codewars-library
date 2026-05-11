export const encode = (s: string): string => {
  let left = 0;
  let right = s.length - 1;
  let result = "";

  while (left <= right) {
    result += s[left];

    if (left !== right) {
      result += s[right];
    }

    left++;
    right--;
  }

  return result;
};

export const decode = (s: string): string => {
  const n = s.length;
  const result: string[] = Array(n);

  let left = 0;
  let right = n - 1;

  for (let i = 0; i < n; i += 2) {
    result[left++] = s[i];

    if (i + 1 < n) {
      result[right--] = s[i + 1];
    }
  }

  return result.join("");
};
