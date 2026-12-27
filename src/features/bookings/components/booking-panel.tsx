"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AvailabilityDateSchema } from "@/features/spaces/space.schema";
import { useFilterSubmit } from "@/shared/hooks/use-filter-submit";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Input } from "@/shared/components/ui/input";
import { AppRoutes } from "@/shared/routes/routes";
import { BookingForm } from "./booking-form";

type BookingPanelProps = {
  spaceId: string;
  spaceName: string;
  hourlyPrice: number;
  date: string;
  today: string;
  hours: readonly number[];
  signedIn: boolean;
};

export function BookingPanel({
  spaceId,
  spaceName,
  hourlyPrice,
  date,
  today,
  hours,
  signedIn,
}: BookingPanelProps) {
  const { submit, pending } = useFilterSubmit(AppRoutes.space(spaceId));
  const {
    register,
    handleSubmit,
    formState: { errors },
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
        <Input
          label="วันที่ต้องการเข้าใช้งาน"
          type="date"
          {...register("date")}
          error={errors.date?.message}
          min={today}

          icon={<Icon name="calendar" />}
          required
        />
        <Button
          type="submit"
          disabled={pending}
          variant="outline"
          className="gap-1.5 min-[390px]:mt-[1.625rem]"
        >
          <Icon name="search" /> ตรวจสอบ
        </Button>
      </form>

      {hours.length === 0 ? (
        <p className="mt-4 rounded-xl bg-wash p-3.5 text-sm text-muted">
          ไม่มีช่วงเวลาว่างในวันที่เลือก กรุณาเลือกวันอื่น
        </p>
      ) : signedIn ? (
        <BookingForm
          key={[spaceId, date, ...hours].join("/")}
          spaceId={spaceId}
          spaceName={spaceName}
          date={date}
          hours={hours}
          hourlyPrice={hourlyPrice}
        />
      ) : (
        <div className="mt-5 border-t border-line pt-5">
          <Button
            href={AppRoutes.loginFor(AppRoutes.space(spaceId, date))}
            className="w-full"
          >
            เข้าสู่ระบบเพื่อจองพื้นที่
          </Button>
        </div>
      )}
    </section>
  );
}
