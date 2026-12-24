"use client";

import { useActionState, useRef, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import { Select } from "@/shared/components/ui/input";
import { formatHour, formatNumber } from "@/shared/lib/format";
import { consecutiveBookingHours } from "../booking-hours";
import type { BookingActionState } from "../booking.schema";
import { createBookingAction } from "../server/booking.actions";

type BookingFormProps = Readonly<{
  spaceId: string;
  spaceName: string;
  date: string;
  hours: readonly number[];
  hourlyPrice: number;
}>;

export function BookingForm({
  spaceId,
  spaceName,
  date,
  hours,
  hourlyPrice,
}: BookingFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const confirmedRef = useRef(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [state, action, pending] = useActionState(
    async (previous: BookingActionState, formData: FormData) => {
      const next = await createBookingAction(previous, formData);
      setConfirmOpen(false);
      return next;
    },
    {},
  );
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

  const timeRangeLabel = duration
    ? `${formatHour(Number(start))}–${formatHour(Number(start) + Number(duration))} น.`
    : "";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (confirmedRef.current) {
      confirmedRef.current = false;
      return;
    }
    event.preventDefault();
    if (!start || !duration || pending) return;
    setConfirmOpen(true);
  };

  const handleConfirm = () => {
    if (!formRef.current || pending) return;
    confirmedRef.current = true;
    formRef.current.requestSubmit();
  };

  return (
    <>
      <form
        ref={formRef}
        action={action}
        onSubmit={handleSubmit}
        className="mt-5 grid gap-4 border-t border-line pt-5"
      >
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
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-canvas/70 px-3.5 py-3"
          aria-live="polite"
        >
          <div className="grid gap-0.5">
            <span className="text-xs font-medium text-muted">
              {duration ? `ช่วงเวลา ${timeRangeLabel}` : "อัตราค่าบริการ"}
            </span>
            <span className="text-xs text-muted">
              {duration ? `${duration} ชั่วโมง · ชำระเงิน` : "ต่อชั่วโมง"}
            </span>
          </div>
          <strong className="text-lg font-bold text-brand">
            ฿{total ?? formatNumber(hourlyPrice)}
          </strong>
        </div>

        {state.message && (
          <p
            role="alert"
            className="rounded-xl border border-danger/25 bg-danger/8 px-3.5 py-2.5 text-sm text-danger"
          >
            {state.message}
          </p>
        )}

        <Button
          type="submit"
          disabled={pending || !start || !duration}
          aria-busy={pending}
          className="w-full"
        >
          {pending ? "กำลังดำเนินการ…" : "จองและชำระเงิน"}
        </Button>
      </form>

      <ConfirmModal
        open={confirmOpen}
        busy={pending}
        busyLabel="กำลังบันทึกการจอง…"
        title="ยืนยันการจองและชำระเงิน"
        description={
          <div className="space-y-3">
            <p>กรุณาตรวจสอบรายละเอียดการจองก่อนดำเนินการชำระเงิน</p>
            <dl className="grid gap-2 rounded-xl border border-line bg-canvas/70 p-3.5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">พื้นที่</dt>
                <dd className="text-right font-semibold text-ink">{spaceName}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">วันที่</dt>
                <dd className="font-semibold text-ink">{date}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">เวลา</dt>
                <dd className="font-semibold text-ink">
                  {timeRangeLabel} ({duration} ชั่วโมง)
                </dd>
              </div>
              <div className="flex justify-between gap-3 border-t border-line pt-2">
                <dt className="font-semibold text-ink">ยอดชำระ</dt>
                <dd className="text-base font-bold text-brand">฿{total}</dd>
              </div>
            </dl>
          </div>
        }
        confirmLabel="ยืนยันและชำระเงิน"
        cancelLabel="กลับไปแก้ไข"
        onConfirm={handleConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}
