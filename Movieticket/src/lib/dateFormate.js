export default function dateFormate(dateString) {
  const date = new Date(dateString);

  return date.toLocaleString("en-US", {
    month: "long",     // January, February...
    day: "numeric",    // 1–31
    year: "numeric",   // 2025
    hour: "numeric",   // 1–12
    minute: "2-digit", // 01–59
    hour12: true       // true = 12hr | false = 24hr
  });
}
