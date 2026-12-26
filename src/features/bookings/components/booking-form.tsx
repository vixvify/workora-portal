"use client";

import { useRouter } from "next/navigation";
import { useActionState, useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import { Select } from "@/shared/components/ui/input";
import {
  formatCalendarDate,
  formatHour,
  formatNumber,
} from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import { consecutiveBookingHours } from "../booking-hours";
import type { BookingActionState, BookingQuote } from "../booking";
import { BOOKING_MESSAGES } from "../booking.constants";
import {
  createBookingAction,
  quoteBookingAction,
} from "../server/booking.actions";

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
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const confirmedRef = useRef(false);
  const [quote, setQuote] = useState<BookingQuote>();
  const [quoting, startQuote] = useTransition();
  const [touched, setTouched] = useState<{
    start?: boolean;
    duration?: boolean;
  }>({});

  const [, action, pending] = useActionState(
    async (previous: BookingActionState, formData: FormData) => {
      const next = await createBookingAction(previous, formData);
      setQuote(undefined);
      if (next.created) {
        toast.success(BOOKING_MESSAGES.createSuccess);
        router.push(AppRoutes.bookings);
      } else if (next.message) {
        toast.error(next.message);
      }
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

  const startError =
    touched.start && !start ? "กรุณาเลือกเวลาเริ่ม" : undefined;
  const durationError =
    touched.duration && start && !duration
      ? "กรุณาเลือกจำนวนชั่วโมง"
      : undefined;

  const timeRangeLabel = duration
    ? `${formatHour(Number(start))}–${formatHour(Number(start) + Number(duration))} น.`
    : "";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (confirmedRef.current) {
      confirmedRef.current = false;
      return;
    }
    event.preventDefault();
    setTouched({ start: true, duration: true });
    if (!start || !duration || pending) return;
    if (quoting) return;
    const form = new FormData(event.currentTarget);
    startQuote(async () => {
      const result = await quoteBookingAction(form);
      if (result.quote) setQuote(result.quote);
      else toast.error(result.message);
    });
  };

  const handleConfirm = () => {
    if (!formRef.current || pending || !quote) return;
    confirmedRef.current = true;
    formRef.current.requestSubmit();
  };

  return (
    <>
      <form
        ref={formRef}
        noValidate
        action={action}
        onSubmit={handleSubmit}
        className="mt-5 grid gap-4 border-t border-line pt-5"
      >
        <input type="hidden" name="spaceId" value={spaceId} />
        <input
          type="hidden"
          name="expectedTotal"
          value={quote?.totalAmount ?? ""}
        />
        <input type="hidden" name="date" value={date} />
        <div className="grid items-start gap-3 min-[390px]:grid-cols-2">
          <Select
            label="เวลาเริ่ม"
            name="startHour"
            disabled={quoting}
            required
            value={start}
            error={startError}
            onBlur={() => setTouched((prev) => ({ ...prev, start: true }))}
            onChange={(event) => {
              setSelection({ start: event.target.value, duration: "" });
              setTouched((prev) => ({ ...prev, start: true, duration: false }));
            }}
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
            disabled={!start || quoting}
            value={duration}
            error={durationError}
            onBlur={() => setTouched((prev) => ({ ...prev, duration: true }))}
            onChange={(event) => {
              setSelection({ start, duration: event.target.value });
              setTouched((prev) => ({ ...prev, duration: true }));
            }}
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
          className="flex flex-wrap items-center justify-between gap-2 rounded-sm bg-accent/50 px-3.5 py-3"
          aria-live="polite"
        >
          <div className="grid gap-0.5">
            <span className="text-xs font-medium text-muted">
              {duration ? `ช่วงเวลา ${timeRangeLabel}` : "อัตราค่าบริการ"}
            </span>
            <span className="text-xs text-muted">
              {duration
                ? `${duration} ชั่วโมง · ราคาก่อนหักสิทธิ์`
                : "ต่อชั่วโมง"}
            </span>
          </div>
          <strong className="text-lg font-bold text-brand">
            ฿{total ?? formatNumber(hourlyPrice)}
          </strong>
        </div>

        <Button
          type="submit"
          disabled={pending || quoting || !start || !duration}
          aria-busy={pending || quoting}
          className="w-full"
        >
          {pending
            ? "กำลังดำเนินการ…"
            : quoting
              ? "กำลังตรวจสอบสิทธิ์…"
              : "ตรวจสอบยอดและจอง"}
        </Button>
      </form>

      <ConfirmModal
        open={Boolean(quote)}
        busy={pending}
        busyLabel="กำลังบันทึกการจอง…"
        title={
          quote?.totalAmount === 0 ? "ยืนยันการจอง" : "ยืนยันการจองและชำระเงิน"
        }
        description={
          <div className="space-y-3">
            <p>
              ระบบใช้สิทธิ์สมาชิกที่มีให้อัตโนมัติ การชำระเงินเป็นแบบจำลอง
              ไม่มีการหักเงินจริง
            </p>
            <dl className="grid gap-2 rounded-sm border border-line bg-wash p-3.5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">พื้นที่</dt>
                <dd className="text-right font-semibold text-ink">
                  {spaceName}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">วันที่</dt>
                <dd className="font-semibold text-ink">
                  {formatCalendarDate(date)}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">เวลา</dt>
                <dd className="font-semibold text-ink">
                  {timeRangeLabel} ({duration} ชั่วโมง)
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>ราคาปกติ</dt>
                <dd>฿{formatNumber(quote?.subtotal ?? 0)}</dd>
              </div>
              {quote && quote.coveredHours > 0 && (
                <div className="flex justify-between gap-3 font-medium text-success">
                  <dt>สิทธิ์สมาชิก {quote.coveredHours} ชม.</dt>
                  <dd>−฿{formatNumber(quote.memberDiscount)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-3 border-t border-line pt-2">
                <dt className="font-semibold text-ink">ยอดชำระ</dt>
                <dd className="text-base font-bold text-brand">
                  ฿{formatNumber(quote?.totalAmount ?? 0)}
                </dd>
              </div>
            </dl>
          </div>
        }
        confirmLabel={
          quote?.totalAmount === 0 ? "ยืนยันการจอง" : "ยืนยันและชำระเงิน"
        }
        cancelLabel="กลับไปแก้ไข"
        onConfirm={handleConfirm}
        onCancel={() => setQuote(undefined)}
      />
    </>
  );
}
