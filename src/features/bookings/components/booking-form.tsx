"use client";

import { useActionState, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { formatHour, formatNumber } from "@/shared/lib/format";
import { Select } from "@/shared/components/ui/input";
import { consecutiveBookingHours } from "../booking-hours";
import { createBookingAction } from "../server/booking.actions";

type BookingFormProps = Readonly<{
  spaceId: string;
  date: string;
  hours: readonly number[];
  hourlyPrice: number;
}>;

export function BookingForm({
  spaceId,
  date,
  hours,
  hourlyPrice,
}: BookingFormProps) {
  const [state, action, pending] = useActionState(createBookingAction, {});
  const [selection, setSelection] = useState({ start: "", duration: "" });
  const start =
    hours.includes(Number(selection.start)) && selection.start !== ""
      ? selection.start
      : "";
  const maxDuration =
    start === "" ? 0 : consecutiveBookingHours(hours, Number(start));
  const duration =
    Number(selection.duration) <= maxDuration ? selection.duration : "";
  const total = duration ? formatNumber(hourlyPrice * Number(duration)) : null;

  return (
    <form action={action} className="mt-4 grid gap-4 border-t border-line pt-4">
      <input type="hidden" name="spaceId" value={spaceId} />
      <input type="hidden" name="date" value={date} />
      <div className="grid gap-3 min-[390px]:grid-cols-2">
        <Select
          label="เวลาเริ่ม"
          name="startHour"
          required
          value={start}
          onChange={(event) =>
            setSelection({ start: event.target.value, duration: "" })
          }
        >
          <option value="" disabled>
            เลือกเวลาเริ่ม
          </option>
          {hours.map((hour) => (
            <option key={hour} value={hour}>
              {formatHour(hour)} น.
            </option>
          ))}
        </Select>
        <Select
          label="ระยะเวลา"
          name="durationHours"
          required
          disabled={!start}
          value={duration}
          onChange={(event) =>
            setSelection({ start, duration: event.target.value })
          }
        >
          <option value="" disabled>
            เลือกจำนวนชั่วโมง
          </option>
          {Array.from({ length: maxDuration }, (_, index) => index + 1).map(
            (hour) => (
              <option key={hour} value={hour}>
                {hour} ชั่วโมง
              </option>
            ),
          )}
        </Select>
      </div>
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-canvas px-3 py-2.5"
        aria-live="polite"
      >
        <span className="text-sm text-muted">
          {duration
            ? `${formatHour(Number(start))}–${formatHour(Number(start) + Number(duration))} น.`
            : "อัตราต่อชั่วโมง"}
        </span>
        <strong className="text-brand">
          ฿{total ?? formatNumber(hourlyPrice)}
        </strong>
      </div>
      <p className="text-xs text-muted">
        การชำระเงินจำลอง ไม่มีการเรียกเก็บเงินจริง
      </p>
      {state.message && (
        <p
          role="alert"
          className="rounded-lg border border-line bg-canvas p-3 text-sm"
        >
          {state.message}
        </p>
      )}
      <Button
        type="submit"
        disabled={pending || !start || !duration}
        aria-busy={pending}
      >
        {pending ? "กำลังจอง…" : "ยืนยันการจอง"}
      </Button>
    </form>
  );
}
