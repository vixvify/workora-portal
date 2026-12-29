"use client";
import { useTransition } from "react";
import { unstable_rethrow } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { BOOKING_MESSAGES } from "../booking.constants";
import { downloadCalendarAction } from "../server/booking.actions";

export function CalendarButton({ id }: Readonly<{ id: string }>) {
  const [pending, startTransition] = useTransition();
  function download() {
    startTransition(async () => {
      try {
        const result = await downloadCalendarAction(id);
        if (!result.calendar) {
          toast.error(result.message ?? BOOKING_MESSAGES.calendarFailed);
          return;
        }
        const link = document.createElement("a");
        link.href = URL.createObjectURL(
          new Blob([result.calendar], { type: "text/calendar;charset=utf-8" }),
        );
        link.download = "workora-" + id + ".ics";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      } catch (error) {
        unstable_rethrow(error);
        toast.error(BOOKING_MESSAGES.calendarFailed);
      }
    });
  }
  return (
    <Button
      type="button"
      variant="outline"
      size="small"
      className="gap-2"
      disabled={pending}
      onClick={download}
    >
      <Icon name="calendar" />
      เพิ่มลงปฏิทิน
    </Button>
  );
}
