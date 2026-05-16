export const driver = (data: string[]): string => {
  const [firstName, middleName, surname, dob, gender] = data;

  const months: Record<string, string> = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };

  const [day, monthText, year] = dob.split("-");
  let month = Number(months[monthText.slice(0, 3)]);

  // Female month + 50
  if (gender === "F") {
    month += 50;
  }

  const surnamePart = surname.toUpperCase().padEnd(5, "9").slice(0, 5);

  const decadeDigit = year[2];
  const monthPart = month.toString().padStart(2, "0");
  const dayPart = day;
  const yearDigit = year[3];

  const initials =
    firstName[0].toUpperCase() +
    (middleName ? middleName[0].toUpperCase() : "9");

  return (
    surnamePart +
    decadeDigit +
    monthPart +
    dayPart +
    yearDigit +
    initials +
    "9AA"
  );
};
