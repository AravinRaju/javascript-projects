function dayType(day) {
  switch (day) {
    case "Monday": case "Tuesday": case "Wednesday":
    case "Thursday": case "Friday": return "Weekday";
    case "Saturday": case "Sunday": return "Weekend";
    default: return "invalid";
  }
}
module.exports = dayType;
