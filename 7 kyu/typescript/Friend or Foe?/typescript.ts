export const friend = (friends: string[]): string[] =>
  friends.filter((name) => name.length === 4);
