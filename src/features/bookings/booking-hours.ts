export function consecutiveBookingHours(
  hours: readonly number[],
  startHour: number,
) {
  const available = new Set(hours);
  let count = 0;
  while (startHour + count < 24 && available.has(startHour + count)) count++;
  return count;
}
