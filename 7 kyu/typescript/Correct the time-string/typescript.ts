export const timeCorrect = (time: string | null): string | null => {
  if (time === null || time === "") return time;

  if (!/^\d{2}:\d{2}:\d{2}$/.test(time)) return null;

  const [h, m, s] = time.split(":").map(Number);

  let total = h * 3600 + m * 60 + s;

  total = ((total % 86400) + 86400) % 86400;

  const hours = String(Math.floor(total / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const seconds = String(total % 60).padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
};
