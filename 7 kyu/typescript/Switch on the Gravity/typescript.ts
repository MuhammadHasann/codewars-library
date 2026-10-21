export const switchGravity = (grid: string[][]): string[][] => {
  const rows = grid.length;
  const cols = grid[0].length;
  const result = Array.from({ length: rows }, () => Array(cols).fill("-"));

  for (let col = 0; col < cols; col++) {
    let bottom = rows - 1;

    for (let row = rows - 1; row >= 0; row--) {
      if (grid[row][col] === "#") {
        result[bottom--][col] = "#";
      }
    }
  }

  return result;
};
