const integer = new Intl.NumberFormat("th-TH");

export function formatNumber(value: number) {
  return integer.format(value);
}

export function bangkokToday() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Bangkok" }).format(
    new Date(),
  );
}

export function formatHour(hour: number) {
  return `${String(hour).padStart(2, "0")}:00`;
}
