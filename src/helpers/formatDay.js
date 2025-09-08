export default function formatDay(date) {
  return Intl.DateTimeFormat("en", { weekday: "short" }).format(new Date(date));
}
