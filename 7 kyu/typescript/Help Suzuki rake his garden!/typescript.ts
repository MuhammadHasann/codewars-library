export const rakeGarden = (garden: string): string =>
  garden.replace(/\b(?!gravel\b|rock\b)\w+\b/g, "gravel");
