export const present = (x: string, y: number): string => {
  switch (x) {
    case "goodpresent":
      return [...x]
        .map((char) => String.fromCharCode(char.charCodeAt(0) + y))
        .join("");
    case "crap":
    case "empty":
      return [...x].sort().join("");
    case "bang":
      return [...x]
        .reduce((sum, char) => sum + char.charCodeAt(0) - y, 0)
        .toString();
    case "badpresent":
      return "Take this back!";
    case "dog":
      return `pass out from excitement ${y} times`;
    default:
      return "";
  }
};
