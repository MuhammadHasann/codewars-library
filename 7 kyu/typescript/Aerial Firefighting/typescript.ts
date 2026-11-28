export const waterbombs = (fire: string, w: number): number =>
  fire
    .split("Y")
    .reduce((total, section) => total + Math.ceil(section.length / w), 0);
