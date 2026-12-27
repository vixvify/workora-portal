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
  return (
    <section
      className="surface-panel p-5 shadow-[0_10px_36px_-18px_#14372840] sm:p-6"
      aria-labelledby="booking-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="booking-heading" className="flex items-center gap-2 text-[1.4rem] font-semibold text-ink">
          <Icon name="calendar" className="text-brand" /> จองพื้นที่นี้
        </h2>
        <span className="text-xs font-medium text-muted">
          เวลาประเทศไทย (ICT)
        </span>
      </div>

      <form
        action={AppRoutes.space(spaceId)}
        className="mt-4 grid items-end gap-2.5 min-[390px]:grid-cols-[minmax(0,1fr)_auto]"
      >
        <Input
          label="วันที่ต้องการเข้าใช้งาน"
          type="date"
          name="date"
          min={today}
          defaultValue={date}
          icon={<Icon name="calendar" />}
          required
        />
        <Button type="submit" variant="outline" className="gap-1.5">
          <Icon name="search" /> ตรวจสอบ
        </Button>
      </form>

      {hours.length === 0 ? (
        <p className="mt-4 rounded-xl bg-wash p-3.5 text-sm text-muted">
          ไม่มีช่วงเวลาว่างในวันที่เลือก กรุณาเลือกวันอื่น
        </p>
      ) : signedIn ? (
        <BookingForm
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
