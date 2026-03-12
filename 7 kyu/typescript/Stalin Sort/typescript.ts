export const stalinSort = (arr: number[]): void => {
  if (arr.length === 0) return;

  let last = arr[0];

  for (let i = 1; i < arr.length; ) {
    if (arr[i] >= last) {
      last = arr[i];
      i++;
    } else {
      // optional
      console.log("Расстрелять!");

      arr.splice(i, 1);
    }
  }
};
