import { Icon } from "@/shared/components/ui/icon";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { formatBangkokDateTime, formatCalendarDate, formatNumber } from "@/shared/lib/format";
import type { AdminOverview as Overview, AdminBookingPage } from "../admin";
import { AdminRoutes } from "../admin.routes";

type OverviewProps = {
  today: string;
  overview: Overview;
  bookings: AdminBookingPage["items"];
};

export function AdminOverview({ today, overview, bookings }: OverviewProps) {
  const daily = AdminRoutes.bookings + "?" + new URLSearchParams({ date: today });
  const metrics = [
    { icon: "location", label: "สาขาที่เปิด", count: overview.activeBranches, total: overview.branches, href: AdminRoutes.branches },
    { icon: "desk", label: "พื้นที่เปิดให้จอง", count: overview.activeSpaces, total: overview.spaces, href: AdminRoutes.spaces },
    { icon: "people", label: "สมาชิกที่มีสิทธิ์", count: overview.activeMembers, total: undefined, href: AdminRoutes.memberships },
  ] as const;

  return (
    <div className="grid min-w-0 grid-cols-1 gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <h1 className="text-3xl font-medium text-brand">ภาพรวม</h1>
        <p className="text-sm text-muted">{formatCalendarDate(today)} · เวลาไทย</p>
      </header>
      <section className="rounded-3xl bg-linear-to-br from-brand-deep to-brand p-5 text-surface sm:p-8" aria-label="สรุปวันนี้">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-medium">การเข้าใช้งานวันนี้</h2>
          <Link href={daily} className="text-sm text-accent underline underline-offset-4">ดูรายการทั้งหมด</Link>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-5 border-t border-white/20 pt-5 sm:grid-cols-[1.5fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-sm">มูลค่าการจองสุทธิ</dt>
            <dd className="mt-1 text-3xl font-semibold text-accent">฿{formatNumber(overview.todayBookingValue)}</dd>
          </div>
          <div>
            <dt className="text-sm">ยืนยันและเสร็จสิ้น</dt>
            <dd className="mt-1 text-3xl font-semibold">{formatNumber(overview.todayBookings)}</dd>
          </div>
          <div>
            <dt className="text-sm">ยกเลิก</dt>
            <dd className="mt-1 text-3xl font-semibold">
              <Link href={daily + "&filter=Cancelled"}>{formatNumber(overview.todayCancellations)}</Link>
            </dd>
          </div>
        </dl>
      </section>
      <div className="grid gap-3 sm:grid-cols-3">
        {metrics.map(({ icon, label, count, total, href }) => (
          <Link key={label} href={href} className="surface-panel p-5 transition-colors hover:border-brand">
            <span className="mb-3 flex items-center justify-between gap-3">
              <span className="feature-icon"><Icon name={icon} /></span>
              <Icon name="arrow" className="-rotate-45 text-lg text-muted" />
            </span>
            <span className="text-sm text-muted">{label}</span>
            <span className="mt-1 block text-2xl font-semibold text-brand">
              {formatNumber(count)}
              {total !== undefined && <span className="text-base font-normal text-muted"> / {formatNumber(total)}</span>}
            </span>
          </Link>
        ))}
      </div>
      <section className="surface-panel divide-y divide-line">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
          <h2 className="text-lg font-medium text-brand">กำลังใช้งานและรอเข้าใช้วันนี้</h2>
          <Button href={daily + "&filter=Upcoming"} size="small" variant="outline">ดูตาราง</Button>
        </div>
        {bookings.length === 0 && <p className="p-4 text-sm text-muted">ไม่มีรายการที่เหลือในวันนี้</p>}
        {bookings.slice(0, 5).map((booking) => (
          <div key={booking.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
            <div><p className="font-medium">{booking.spaceName}</p>
              <p className="text-sm text-muted">{booking.branchName}</p>
            </div>
            <time className="text-sm" dateTime={booking.startAt}>{formatBangkokDateTime(booking.startAt)}</time>
          </div>
        ))}
      </section>
    </div>
  );
}
