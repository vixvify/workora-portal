"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { QuoteRequestSchema } from "../booking.schema";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import MenuItem from "@mui/material/MenuItem";
import { Select } from "@/shared/components/ui/select";
import {
  formatCalendarDate,
  formatHour,
  formatNumber,
} from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import { consecutiveBookingHours } from "../booking-hours";
import type { BookingQuote } from "../booking";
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
  const [quote, setQuote] = useState<BookingQuote>();
  const {
    control,
    resetField,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(QuoteRequestSchema, undefined, { raw: true }),
    mode: "onTouched",
    defaultValues: { spaceId, date, startHour: "", durationHours: "" },
  });
  const [start, duration] = useWatch({
    control,
    name: ["startHour", "durationHours"],
  });
  const pending = isSubmitting && !!quote;
  const quoting = isSubmitting && !quote;
  const maxDuration =
    start === "" ? 0 : consecutiveBookingHours(hours, Number(start));
  const total = duration ? formatNumber(hourlyPrice * Number(duration)) : null;

  const timeRangeLabel = duration
    ? `${formatHour(Number(start))}–${formatHour(Number(start) + Number(duration))} น.`
    : "";

  const onSubmit = handleSubmit(async (input) => {
    const result = await quoteBookingAction(input);
    if (result.quote) setQuote(result.quote);
    else toast.error(result.message);
  });

  const handleConfirm = handleSubmit(async (input) => {
    if (!quote) return;
    const next = await createBookingAction({
      ...input,
      expectedTotal: String(quote.totalAmount),
    });
    setQuote(undefined);
    if (next.created) {
      toast.success(BOOKING_MESSAGES.createSuccess);
      router.push(AppRoutes.bookings);
    } else if (next.message) toast.error(next.message);
  });

  return (
    <>
      <form
        noValidate
        onSubmit={onSubmit}
        className="mt-5 grid gap-4 border-t border-line pt-5"
      >
        <div className="grid items-start gap-3 min-[390px]:grid-cols-2">
          <Select
            label="เวลาเริ่ม"
            name="startHour"
            control={control}
            onValueChange={() => resetField("durationHours")}
            disabled={isSubmitting}
            required
          >
            <MenuItem value="" disabled sx={{ display: "none" }}>
              เลือกเวลาเริ่ม
            </MenuItem>
            {hours.map((hour) => (
              <MenuItem key={hour} value={String(hour)}>
                {formatHour(hour)} น.
              </MenuItem>
            ))}
          </Select>
          <Select
            label="ระยะเวลา"
            name="durationHours"
            control={control}
            disabled={!start || isSubmitting}
            required
          >
            <MenuItem value="" disabled sx={{ display: "none" }}>
              เลือกชั่วโมง
            </MenuItem>
            {Array.from({ length: maxDuration }, (_, index) => index + 1).map(
              (hour) => (
                <MenuItem key={hour} value={String(hour)}>
                  {hour} ชั่วโมง
                </MenuItem>
              ),
            )}
          </Select>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-wash px-3.5 py-3"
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
          disabled={isSubmitting || !start || !duration}
          aria-busy={isSubmitting}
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
            <dl className="grid gap-2 rounded-xl border border-line bg-wash p-3.5 text-sm">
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
