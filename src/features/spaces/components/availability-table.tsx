import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { formatHour } from "@/shared/lib/format";
import type { AvailabilitySlot } from "../space";

export function AvailabilityTable({
  date,
  slots,
  today,
  action,
  demo,
}: Readonly<{
  date: string;
  slots: readonly AvailabilitySlot[];
  today: string;
  action: string;
  demo: boolean;
}>) {
  return (
    <section
      className="surface-panel p-5 sm:p-6"
      aria-labelledby="availability-heading"
    >
      <h2 id="availability-heading" className="text-xl font-bold">
        ตารางเวลาว่าง
      </h2>
      <p className="mt-2 text-sm text-muted">
        {demo
          ? "ตารางตัวอย่าง แสดงช่วงละ 1 ชั่วโมง"
          : "ช่วงละ 1 ชั่วโมง ตามเวลาประเทศไทย"}
      </p>
      <form action={action} className="mt-5 flex flex-wrap items-end gap-3">
        <div className="min-w-36 flex-1">
          <Input
            label="วันที่"
            type="date"
            name="date"
            min={today}
            defaultValue={date}
            required
          />
        </div>
        <Button type="submit" variant="outline">
          ดูเวลาว่าง
        </Button>
      </form>
      {slots.length === 0 ? (
        <p className="mt-5 rounded-lg bg-canvas p-3 text-sm text-muted">
          {date < today
            ? "เลือกวันนี้หรือวันถัดไปเพื่อดูเวลาว่าง"
            : "ไม่มีช่วงเวลาที่แสดงสำหรับวันที่เลือก"}
        </p>
      ) : (
        <table
          aria-label="สถานะช่วงเวลา"
          className="mt-5 w-full text-left text-sm"
        >
          <thead>
            <tr className="border-b border-line text-muted">
              <th scope="col" className="py-2">
                เวลา
              </th>
              <th scope="col" className="py-2 text-right">
                สถานะ
              </th>
            </tr>
          </thead>
          <tbody>
            {slots.map(({ hour, available }) => (
              <tr key={hour} className="border-b border-line last:border-b-0">
                <th scope="row" className="py-2.5 font-medium">
                  {formatHour(hour)}–{formatHour(hour + 1)}
                </th>
                <td className="py-2.5 text-right">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${available ? "bg-success/10 text-success" : "bg-canvas text-muted"}`}
                  >
                    {available ? "ว่าง" : "ไม่ว่าง"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
