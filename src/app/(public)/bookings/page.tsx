import { bookingFilters, type BookingFilter } from "@/features/bookings/booking";
import { Button } from "@/shared/components/ui/button";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { bookingService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { BookingHistoryQuerySchema } from "@/features/bookings/booking.schema";
import { BookingHistory } from "@/features/bookings/components/booking-history";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { ListPagination } from "@/shared/components/ui/list-pagination";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { isAppError } from "@/shared/errors/app.error";
import { AppRoutes } from "@/shared/routes/routes";

export const metadata: Metadata = { title: "การจองของฉัน" };

type BookingPageProps = Readonly<{
  searchParams: Promise<{
    filter?: string | string[];
    page?: string | string[];
  }>;
}>;

async function loadBookingHistory(token: string, page: number, filter?: BookingFilter) {
  try {
    return await bookingService.getHistory(token, page, filter);
  } catch (error) {
    if (isAppError(error, 401))
      redirect(AppRoutes.loginFor(AppRoutes.bookings));
    throw error;
  }
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const token = await readAuthToken();
  if (!token) redirect(AppRoutes.loginFor(AppRoutes.bookings));

  const { page = 1, filter } = BookingHistoryQuerySchema.parse(await searchParams);
  const { bookings, pagination } = await loadBookingHistory(token, page, filter);

  return (
    <>
      <PageHeading
        title="การจองของฉัน"
        description="ตรวจสอบประวัติการจอง สถานะการชำระเงิน และจัดการเวลาเข้าใช้งาน"
      />
      <ContentContainer className="grid gap-6 py-8 sm:py-10">
        <nav aria-label="กรองสถานะการจอง" className="flex flex-wrap gap-2">
          <Button size="small" variant={filter ? "outline" : "primary"} href={AppRoutes.bookings}
            aria-current={!filter ? "page" : undefined}>ทั้งหมด</Button>
          {Object.entries(bookingFilters).map(([key, label]) => (
            <Button key={key} size="small" variant={filter === key ? "primary" : "outline"}
              aria-current={filter === key ? "page" : undefined}
              href={AppRoutes.bookings + "?" + new URLSearchParams({ filter: key })}>{label}</Button>
          ))}
        </nav>
        {filter && !bookings.length ? (
          <p className="surface-panel p-6 text-muted">ไม่พบรายการในหมวด {bookingFilters[filter]}</p>
        ) : <BookingHistory bookings={bookings} />}
        <ListPagination
          query={filter ? { filter } : undefined}
          pagination={pagination}
          itemLabel="รายการจอง"
          basePath={AppRoutes.bookings}
        />
      </ContentContainer>
    </>
  );
}
