export const number = (busStops: [number, number][]): number =>
  busStops.reduce((total, [on, off]) => total + on - off, 0);
