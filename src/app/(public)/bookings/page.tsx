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
    page?: string | string[];
  }>;
}>;

async function loadBookingHistory(token: string, page: number) {
  try {
    return await bookingService.getHistory(token, page);
  } catch (error) {
    if (isAppError(error, 401))
      redirect(AppRoutes.loginFor(AppRoutes.bookings));
    throw error;
  }
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const token = await readAuthToken();
  if (!token) redirect(AppRoutes.loginFor(AppRoutes.bookings));

  const { page = 1 } = BookingHistoryQuerySchema.parse(await searchParams);
  const { bookings, pagination } = await loadBookingHistory(token, page);

  return (
    <>
      <PageHeading
        title="การจองของฉัน"
        description="ตรวจสอบประวัติการจอง สถานะการชำระเงิน และจัดการเวลาเข้าใช้งาน"
      />
      <ContentContainer className="grid gap-6 py-8 sm:py-10">
        <BookingHistory bookings={bookings} />
        <ListPagination
          pagination={pagination}
          itemLabel="รายการจอง"
          basePath={AppRoutes.bookings}
        />
      </ContentContainer>
    </>
  );
}
