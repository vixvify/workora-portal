import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { bookingService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { PageNumberSchema } from "@/shared/lib/pagination";
import { BookingHistory } from "@/features/bookings/components/booking-history";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Icon } from "@/shared/components/ui/icon";
import { ListPagination } from "@/shared/components/ui/list-pagination";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { firstSearchParam } from "@/shared/lib/validation";
import { missingBookingSession } from "@/features/bookings/server/booking.errors";
import { AppRoutes } from "@/shared/routes/routes";

export const metadata: Metadata = { title: "การจองของฉัน" };

type BookingPageProps = Readonly<{
  searchParams: Promise<{
    page?: string | string[];
    created?: string | string[];
  }>;
}>;

async function loadBookingHistory(token: string, page: number) {
  try {
    return await bookingService.getHistory(token, page);
  } catch (error) {
    if (missingBookingSession(error))
      redirect(AppRoutes.loginFor(AppRoutes.bookings));
    throw error;
  }
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const token = await readAuthToken();
  if (!token) redirect(AppRoutes.loginFor(AppRoutes.bookings));

  const query = await searchParams;
  const page =
    PageNumberSchema.safeParse(firstSearchParam(query.page)).data ?? 1;
  const { bookings, pagination } = await loadBookingHistory(token, page);

  return (
    <>
      <PageHeading
        title="การจองของฉัน"
        description="ตรวจสอบประวัติการจอง สถานะการชำระเงิน และจัดการเวลาเข้าใช้งาน"
      />
      <ContentContainer
        contentWidth="narrow"
        className="grid gap-6 py-8 sm:py-10"
      >
        {firstSearchParam(query.created) === "1" && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-xl border border-success/25 bg-success/10 px-4 py-3 text-sm font-medium text-success"
          >
            <Icon name="check" className="text-base" />
            บันทึกการจองและชำระเงินเรียบร้อยแล้ว
          </p>
        )}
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
