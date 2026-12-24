"use client";

import { useActionState } from "react";
import { Button } from "@/shared/components/ui/button";
import { cancelBookingAction } from "../server/booking.actions";

export function CancelBookingForm({ id }: Readonly<{ id: string }>) {
  const [state, action, pending] = useActionState(cancelBookingAction, {});
  return (
    <form action={action} className="grid gap-2">
      <input type="hidden" name="id" value={id} />
      {state.message && (
        <p role="alert" className="text-sm text-muted">
          {state.message}
        </p>
      )}
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "กำลังยกเลิก…" : "ยกเลิกการจอง"}
      </Button>
    </form>
  );
}
