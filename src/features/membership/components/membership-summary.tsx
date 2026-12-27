import { Disclosure } from "@/shared/components/ui/disclosure";
import { Button } from "@/shared/components/ui/button";
import { formatCalendarDate, formatNumber } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import type { MembershipAccount } from "../membership";

export function MembershipSummary({ account }: { account: MembershipAccount }) {
  const { current, history } = account;
  return (
    <>
      {current && (
        <section className="surface-panel mb-7 grid items-center gap-5 border-l-4 border-l-brand p-5 sm:p-6 lg:grid-cols-[1.4fr_1fr_auto]">
          <div>
            <p className="text-sm font-medium text-success">
              สมาชิกของฉัน · ใช้งานอยู่
            </p>
            <h2 className="mt-1 text-2xl font-medium text-brand">
              {current.planName}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {current.branchName ?? "ทุกสาขา"} · ถึง{" "}
              {formatCalendarDate(current.lastDay)}
            </p>
            <p className="text-sm text-muted">
              ชำระจำลอง ฿{formatNumber(current.amountPaid)} ·
              ไม่ต่ออายุอัตโนมัติ
            </p>
          </div>
          <dl className="grid gap-3 text-sm">
            <div className="flex justify-between gap-3">
              <dt>โต๊ะทำงาน</dt>
              <dd className="font-semibold text-brand">
                {current.deskDays === null
                  ? "ไม่จำกัดวัน"
                  : `เหลือ ${current.deskDays - current.usedDays} / ${current.deskDays} วัน`}
              </dd>
            </div>
            <div className="flex justify-between gap-3 border-t border-line pt-3">
              <dt>ห้องประชุม</dt>
              <dd className="font-semibold text-brand">
                เหลือ {current.meetingHours - current.usedHours} /{" "}
                {current.meetingHours} ชม.
              </dd>
            </div>
          </dl>
          <Button href={AppRoutes.spaces}>จองพื้นที่</Button>
        </section>
      )}
      {history.length > 0 && (
        <div className="mb-6">
          <Disclosure title={`ประวัติแพ็กเกจที่หมดอายุ (${history.length})`}>
            {history.map((item) => (
              <p
                key={item.id}
                className="mt-3 border-t border-line pt-3 text-sm"
              >
                {item.planName} · {formatCalendarDate(item.startsOn)} –{" "}
                {formatCalendarDate(item.lastDay)} · ฿
                {formatNumber(item.amountPaid)}
              </p>
            ))}
          </Disclosure>
        </div>
      )}
    </>
  );
}
