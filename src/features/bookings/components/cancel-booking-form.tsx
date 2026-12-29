"use client";
import { unstable_rethrow } from "next/navigation";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CancelBookingSchema } from "../booking.schema";
import { BOOKING_MESSAGES } from "../booking.constants";
import { cancelBookingAction } from "../server/booking.actions";

type CancelBookingFormProps = Readonly<{
  id: string;
  bookingNumber: string;
  spaceName: string;
}>;

export function CancelBookingForm({
  id,
  bookingNumber,
  spaceName,
}: CancelBookingFormProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const {
    handleSubmit,
    formState: { isSubmitting: pending },
  } = useForm({
    resolver: zodResolver(CancelBookingSchema),
    mode: "onTouched",
    defaultValues: { id },
  });
  const handleConfirm = handleSubmit(async (input) => {
    try {
      const next = await cancelBookingAction(input);
      if (next.message) toast.error(next.message);
      else toast.success(BOOKING_MESSAGES.cancelSuccess);
      setConfirmOpen(false);
    } catch (error) {
      unstable_rethrow(error);
      toast.error(BOOKING_MESSAGES.cancelFailed);
    }
  });

  return (
    <>
      <form
        noValidate
        onSubmit={handleSubmit(() => setConfirmOpen(true))}
        className="flex flex-col items-start gap-2 sm:items-end"
      >
        <Button
          type="submit"
          variant="outline"
          size="small"
          disabled={pending}
          className="border-danger/35 text-danger hover:border-danger hover:bg-danger/6"
        >
          {pending ? "กำลังยกเลิก…" : "ยกเลิกการจอง"}
        </Button>
      </form>

      <ConfirmModal
        open={confirmOpen}
        busy={pending}
        busyLabel="กำลังยกเลิกการจอง…"
        tone="danger"
        title="ยืนยันการยกเลิกการจอง"
        description={
          <>
            คุณต้องการยกเลิกการจอง{" "}
            <strong className="font-semibold text-ink">{bookingNumber}</strong>{" "}
            ({spaceName}) ใช่หรือไม่
            เมื่อยกเลิกแล้วช่วงเวลาดังกล่าวจะเปิดให้ผู้อื่นจองได้ทันที
          </>
        }
        confirmLabel="ยืนยันการยกเลิก"
        cancelLabel="เก็บการจองไว้"
        onConfirm={handleConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}
