"use client";
import { unstable_rethrow } from "next/navigation";

import Alert from "@mui/material/Alert";
import type { AvailabilitySlot } from "@/features/spaces/space";
import { AvailabilityTable } from "@/features/spaces/components/availability-table";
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
import { bookingDefaults, consecutiveBookingHours } from "../booking-hours";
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
  slots: readonly AvailabilitySlot[];
  time?: number;
  durationHours?: number;
  signedIn: boolean;
  today: string;
}>;

export function BookingForm({
  spaceId,
  spaceName,
  date,
  hours,
  hourlyPrice,
  slots,
  time,
  durationHours,
  signedIn,
  today,
}: BookingFormProps) {
  const router = useRouter();
  const initial = bookingDefaults(hours, time, durationHours);
  const [quote, setQuote] = useState<BookingQuote>();
  const {
    control,
    resetField,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(QuoteRequestSchema, undefined, { raw: true }),
    mode: "onTouched",
    defaultValues: {
      spaceId,
      date,
      startHour: initial.startHour,
      durationHours: initial.durationHours,
    },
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

  const loginPath = AppRoutes.loginFor(
    AppRoutes.space(
      spaceId,
      date,
      start ? Number(start) : undefined,
      duration ? Number(duration) : undefined,
    ),
  );
  function selectSlot(hour: number) {
    const selection = bookingDefaults(hours, hour, Number(duration) || 1);
    setValue("startHour", selection.startHour, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("durationHours", selection.durationHours, {
      shouldDirty: true,
      shouldValidate: true,
    });
    document
      .getElementById("booking-heading")
      ?.scrollIntoView({ block: "center" });
  }
  const onSubmit = handleSubmit(async (input) => {
    if (!signedIn) {
      router.push(loginPath);
      return;
    }
    try {
      const result = await quoteBookingAction(input);
      if (result.quote) setQuote(result.quote);
      else toast.error(result.message);
    } catch (error) {
      unstable_rethrow(error);
      toast.error(BOOKING_MESSAGES.quoteFailed);
    }
  });

  const handleConfirm = handleSubmit(async (input) => {
    if (!quote) return;
    try {
      const next = await createBookingAction({
        ...input,
        expectedTotal: String(quote.totalAmount),
      });
      setQuote(undefined);
      if (next.created) {
        toast.success(BOOKING_MESSAGES.createSuccess);
        router.push(AppRoutes.bookings);
      } else if (next.message) toast.error(next.message);
    } catch (error) {
      unstable_rethrow(error);
      toast.error(BOOKING_MESSAGES.createFailed);
    }
  });

  return (
    <>
      <form
        noValidate
        onSubmit={onSubmit}
        className="mt-5 grid gap-4 border-t border-line pt-5"
      >
        {initial.unavailable && !duration && (
          <Alert severity="warning">{BOOKING_MESSAGES.slotUnavailable}</Alert>
        )}
        <div className="grid items-start gap-3 min-[390px]:grid-cols-2">
          <Select
            label="เวลาเริ่ม"
            name="startHour"
            control={control}
            onValueChange={() =>
              resetField("durationHours", { defaultValue: "" })
            }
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

        {signedIn ? (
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
        ) : (
          <Button href={loginPath} className="w-full">
            เข้าสู่ระบบเพื่อจองพื้นที่
          </Button>
        )}
      </form>
      <AvailabilityTable
        date={date}
        today={today}
        slots={slots}
        onSelect={selectSlot}
        disabled={isSubmitting}
        selectedStart={start ? Number(start) : undefined}
        selectedHours={Number(duration) || 1}
      />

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
