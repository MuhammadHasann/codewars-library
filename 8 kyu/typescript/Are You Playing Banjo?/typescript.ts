export const areYouPlayingBanjo = (name: string): string =>
  name.charAt(0).toLowerCase() === "r"
    ? `${name} plays banjo`
    : `${name} does not play banjo`;
