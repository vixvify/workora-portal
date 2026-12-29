"use client";

import Alert from "@mui/material/Alert";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AvailabilityDateSchema } from "@/features/spaces/space.schema";
import { useFilterSubmit } from "@/shared/hooks/use-filter-submit";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Picker } from "@/shared/components/ui/picker";
import { AppRoutes } from "@/shared/routes/routes";
import type { AvailabilitySlot } from "@/features/spaces/space";
import { AvailabilityTable } from "@/features/spaces/components/availability-table";
import { BookingForm } from "./booking-form";

type BookingPanelProps = {
  spaceId: string;
  spaceName: string;
  hourlyPrice: number;
  date: string;
  today: string;
  slots: readonly AvailabilitySlot[];
  time?: number;
  durationHours?: number;
  signedIn: boolean;
};

export function BookingPanel({
  spaceId,
  spaceName,
  hourlyPrice,
  date,
  today,
  slots,
  time,
  durationHours,
  signedIn,
}: BookingPanelProps) {
  const hours = slots.filter((slot) => slot.available).map((slot) => slot.hour);
  const { submit, pending } = useFilterSubmit(AppRoutes.space(spaceId));
  const {
    control,
    handleSubmit,
    formState: { isDirty },
  } = useForm({
    resolver: zodResolver(AvailabilityDateSchema(today)),
    mode: "onTouched",
    defaultValues: { date },
  });
  return (
    <section
      className="surface-panel p-5 shadow-[0_10px_36px_-18px_#14372840] sm:p-6"
      aria-labelledby="booking-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="booking-heading"
          className="flex items-center gap-2 text-[1.4rem] font-semibold text-ink"
        >
          <Icon name="calendar" className="text-brand" /> จองพื้นที่นี้
        </h2>
        <span className="text-xs font-medium text-muted">
          เวลาประเทศไทย (ICT)
        </span>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(submit)}
        className="mt-4 grid items-start gap-2.5 min-[390px]:grid-cols-[minmax(0,1fr)_auto]"
      >
        <Picker
          label="วันที่ต้องการเข้าใช้งาน"
          control={control}
          name="date"
          min={today}
          required
        />
        <Button
          type="submit"
          disabled={pending}
          variant="outline"
          className="h-[46px] gap-1.5 min-[390px]:mt-[1.625rem]"
        >
          <Icon name="search" /> ตรวจสอบ
        </Button>
      </form>

      {isDirty || pending ? (
        <Alert
          role="status"
          severity="info"
          className="mt-4 bg-wash text-brand"
        >
          {pending
            ? "กำลังตรวจสอบช่วงเวลาว่าง…"
            : "กดตรวจสอบเพื่อดูช่วงเวลาว่างของวันที่เลือก"}
        </Alert>
      ) : hours.length === 0 ? (
        <AvailabilityTable slots={slots} date={date} today={today} />
      ) : (
        <BookingForm
          key={[spaceId, date, ...hours].join("/")}
          spaceId={spaceId}
          spaceName={spaceName}
          hourlyPrice={hourlyPrice}
          date={date}
          today={today}
          slots={slots}
          hours={hours}
          signedIn={signedIn}
          time={time}
          durationHours={durationHours}
        />
      )}
    </section>
  );
}
