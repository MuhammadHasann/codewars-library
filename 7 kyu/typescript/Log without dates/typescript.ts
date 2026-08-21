export const checkLogs = (events: string[]): number =>
  events.length
    ? 1 + events.slice(1).filter((e, i) => e <= events[i]).length
    : 0;
