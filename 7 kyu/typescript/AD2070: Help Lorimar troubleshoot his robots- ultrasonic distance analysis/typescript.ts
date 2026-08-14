export type SensorLog = ["Distance:", number, "Meters", string];
export type SensorLogs = SensorLog[];

export const sensorAnalysis = (d: SensorLogs): [number, number] =>
  ((v, m) => [
    +m.toFixed(4),
    +Math.sqrt(
      v.reduce((s, x) => s + (x - m) ** 2, 0) / (v.length - 1),
    ).toFixed(4),
  ])(
    d.map(([, v]) => v),
    d.reduce((s, [, v]) => s + v, 0) / d.length,
  );
