"use client";

import { useActionState, useRef, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import type { BookingActionState } from "../booking.schema";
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
  const formRef = useRef<HTMLFormElement>(null);
  const confirmedRef = useRef(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [state, action, pending] = useActionState(
    async (previous: BookingActionState, formData: FormData) => {
      const next = await cancelBookingAction(previous, formData);
      setConfirmOpen(false);
      return next;
    },
    {},
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (confirmedRef.current) {
      confirmedRef.current = false;
      return;
    }
    event.preventDefault();
    if (!pending) setConfirmOpen(true);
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
        className="flex flex-col items-start gap-2 sm:items-end"
      >
        <input type="hidden" name="id" value={id} />
        {state.message && (
          <p
            role="alert"
            className="rounded-lg bg-danger/8 px-2.5 py-1.5 text-xs text-danger"
          >
            {state.message}
          </p>
        )}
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
