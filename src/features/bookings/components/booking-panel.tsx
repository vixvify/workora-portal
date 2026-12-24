import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Input } from "@/shared/components/ui/input";
import { AppRoutes } from "@/shared/routes/routes";
import { BookingForm } from "./booking-form";

type BookingPanelProps = {
  spaceId: string;
  hourlyPrice: number;
  date: string;
  today: string;
  hours: readonly number[];
  signedIn: boolean;
};

export function BookingPanel({
  spaceId,
  hourlyPrice,
  date,
  today,
  hours,
  signedIn,
}: BookingPanelProps) {
  return (
    <section
      className="surface-panel p-5 sm:p-6"
      aria-labelledby="booking-heading"
    >
      <h2 id="booking-heading" className="text-xl font-bold">
        จองพื้นที่
      </h2>
      <form
        action={AppRoutes.space(spaceId)}
        className="mt-4 grid items-end gap-3 min-[390px]:grid-cols-[minmax(0,1fr)_auto]"
      >
        <Input
          label="วันที่จอง"
          type="date"
          name="date"
          min={today}
          defaultValue={date}
          required
        />
        <Button type="submit" variant="outline" className="gap-2">
          <Icon name="search" /> ดูเวลาว่าง
        </Button>
      </form>
      {hours.length === 0 ? (
        <p className="mt-4 rounded-lg bg-canvas p-3 text-sm text-muted">
          ไม่มีเวลาว่างในวันที่เลือก ลองเปลี่ยนวันที่
        </p>
      ) : signedIn ? (
        <BookingForm
          spaceId={spaceId}
          date={date}
          hours={hours}
          hourlyPrice={hourlyPrice}
        />
      ) : (
        <Button
          href={AppRoutes.loginFor(AppRoutes.space(spaceId, date))}
          className="mt-4 w-full"
        >
          เข้าสู่ระบบเพื่อจอง
        </Button>
      )}
    </section>
  );
}
