import Chip from "@mui/material/Chip";
import { formatHour } from "@/shared/lib/format";
import type { AvailabilitySlot } from "../space";

export function AvailabilityTable({
  date,
  slots,
  today,
}: Readonly<{
  date: string;
  slots: readonly AvailabilitySlot[];
  today: string;
}>) {
  return (
    <section
      className="surface-panel p-5 sm:p-6"
      aria-labelledby="availability-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="availability-heading"
          className="text-lg font-semibold text-ink"
        >
          ตารางเวลาว่าง
        </h2>
        <span className="text-xs text-muted">ช่วงละ 1 ชั่วโมง</span>
      </div>
      {slots.length === 0 ? (
        <p className="mt-4 rounded-xl border border-line bg-canvas/70 p-3.5 text-sm text-muted">
          {date < today
            ? "เลือกวันนี้หรือวันถัดไปเพื่อดูเวลาว่าง"
            : "ไม่มีช่วงเวลาที่แสดงสำหรับวันที่เลือก"}
        </p>
      ) : (
        <ul
          aria-label="สถานะช่วงเวลา"
          className="mt-4 grid gap-2 min-[410px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
        >
          {slots.map(({ hour, available, status }) => {
            const label = available
              ? "ว่าง"
              : status === "elapsed"
                ? "ปิดรับจอง"
                : status === "booked"
                  ? "จองแล้ว"
                  : "ไม่ว่าง";

            return (
              <li
                key={hour}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
                  available
                    ? "border-success/25 bg-success/6 text-ink"
                    : "border-line bg-canvas/60 text-muted"
                }`}
              >
                <span className="font-medium tabular-nums">
                  {formatHour(hour)}–{formatHour(hour + 1)}
                </span>
                <Chip
                  size="small"
                  label={label}
                  className={`h-5 text-[11px] font-semibold ${
                    available
                      ? "bg-success/15 text-success"
                      : "bg-line/50 text-muted"
                  }`}
                />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
