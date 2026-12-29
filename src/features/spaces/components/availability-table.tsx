import ButtonBase from "@mui/material/ButtonBase";
import Chip from "@mui/material/Chip";
import { formatHour } from "@/shared/lib/format";
import type { AvailabilitySlot } from "../space";

export function AvailabilityTable({
  date,
  slots,
  today,
  onSelect,
  selectedStart,
  selectedHours = 1,
  disabled,
}: Readonly<{
  date: string;
  slots: readonly AvailabilitySlot[];
  today: string;
  selectedStart?: number;
  selectedHours?: number;
  onSelect?: (hour: number) => void;
  disabled?: boolean;
}>) {
  return (
    <section
      className="mt-5 border-t border-line pt-5"
      aria-labelledby="availability-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="availability-heading"
          className="text-lg font-semibold text-ink"
        >
          ตารางเวลาว่าง
        </h2>
        <span className="text-xs text-muted">ช่วงละ 1 ชม.</span>
      </div>
      {onSelect ? (
        <p className="mt-1 text-sm text-muted">
          เลือกเวลาเริ่มจากช่องว่าง แล้วปรับระยะเวลาด้านบน
        </p>
      ) : (
        slots.length > 0 && (
          <p className="mt-1 text-sm text-muted">
            ไม่มีช่วงเวลาว่าง กรุณาเลือกวันอื่น
          </p>
        )
      )}
      {slots.length === 0 ? (
        <p className="mt-4 rounded-xl border border-line bg-canvas/70 p-3.5 text-sm text-muted">
          {date < today
            ? "เลือกวันนี้หรือวันถัดไปเพื่อดูเวลาว่าง"
            : "ไม่มีช่วงเวลาที่แสดงสำหรับวันที่เลือก"}
        </p>
      ) : (
        <ul
          aria-label="สถานะช่วงเวลา"
          className="mt-4 grid gap-2 min-[390px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
        >
          {slots.map(({ hour, available, status }) => {
            const selected =
              selectedStart !== undefined &&
              hour >= selectedStart &&
              hour < selectedStart + selectedHours;
            const label = selected
              ? "เลือกแล้ว"
              : available
                ? "ว่าง"
                : status === "elapsed"
                  ? "ปิดรับจอง"
                  : status === "booked"
                    ? "จองแล้ว"
                    : "ไม่ว่าง";

            return (
              <li key={hour}>
                <ButtonBase
                  disabled={!available || disabled || !onSelect}
                  aria-pressed={selected}
                  onClick={() => onSelect?.(hour)}
                  className={`flex w-full min-h-11 items-center justify-between gap-1 rounded-xl border px-2 py-2 text-xs hover:border-brand focus-visible:ring-2 focus-visible:ring-brand ${
                    selected
                      ? "bg-brand text-white border-brand"
                      : available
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
                      selected
                        ? "bg-accent text-brand"
                        : available
                          ? "bg-success/15 text-success"
                          : "bg-line/50 text-muted"
                    }`}
                  />
                </ButtonBase>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
