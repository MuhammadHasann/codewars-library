export const combat = (health: number, damage: number): number =>
  health - damage < 0 ? 0 : health - damage;
