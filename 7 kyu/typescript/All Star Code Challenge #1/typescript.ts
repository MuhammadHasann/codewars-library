interface Player {
  team: string;
  ppg: number;
}

export const sumPPG = (player1: Player, player2: Player): number =>
  player1.ppg + player2.ppg;
