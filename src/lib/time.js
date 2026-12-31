const rtf = new Intl.RelativeTimeFormat("vi", { numeric: "always" });
const units = [
  ["year", 31536000],
  ["month", 2592000],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

export function timeAgo(date) {
  const seconds = Math.max(0, (Date.now() - new Date(date)) / 1000);
  for (const [unit, size] of units) {
    if (seconds >= size) return rtf.format(-Math.floor(seconds / size), unit);
  }
  return "Vừa xong";
}
