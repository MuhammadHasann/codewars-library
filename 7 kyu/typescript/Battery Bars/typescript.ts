export const batteryBars = (percent: number): string =>
  `[${"#".repeat(Math.floor(percent / 20))}${".".repeat(5 - Math.floor(percent / 20))}]`;
