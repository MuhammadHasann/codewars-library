export const sabb = (s: string, val: number, happiness: number): string =>
  val + happiness + [...s].filter((c) => "sabbatical".includes(c)).length > 22
    ? "Sabbatical! Boom!"
    : "Back to your desk, boy.";
