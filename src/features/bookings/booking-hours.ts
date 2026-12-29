export function consecutiveBookingHours(
  hours: readonly number[],
  startHour: number,
) {
  const available = new Set(hours);
  for (let hour = startHour; hour < 24; hour++) {
    if (!available.has(hour)) return hour - startHour;
  }
  return Math.max(0, 24 - startHour);
}

export function bookingDefaults(
  hours: readonly number[],
  time?: number,
  duration?: number,
) {
  const start =
    time === undefined && duration !== undefined
      ? hours.find((hour) => consecutiveBookingHours(hours, hour) >= duration)
      : time;
  const available =
    start === undefined ? 0 : consecutiveBookingHours(hours, start);
  return {
    startHour: available ? String(start) : "",
    durationHours:
      duration !== undefined && duration <= available ? String(duration) : "",
    unavailable:
      (time !== undefined || duration !== undefined) &&
      available < (duration ?? 1),
  };
}
