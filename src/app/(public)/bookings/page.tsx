import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { bookingService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { BookingPageSchema } from "@/features/bookings/booking.schema";
import { BookingHistory } from "@/features/bookings/components/booking-history";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Icon } from "@/shared/components/ui/icon";
import { ListPagination } from "@/shared/components/ui/list-pagination";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { firstSearchParam } from "@/shared/lib/validation";
import { WorkoraHttpError } from "@/shared/lib/workora-http";
import { AppRoutes } from "@/shared/routes/routes";

export const metadata: Metadata = { title: "การจองของฉัน" };

type BookingPageProps = Readonly<{
  searchParams: Promise<{
    page?: string | string[];
    created?: string | string[];
  }>;
}>;

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const token = await readAuthToken();
  if (!token) redirect(AppRoutes.loginFor(AppRoutes.bookings));

  const query = await searchParams;
  const page =
    BookingPageSchema.safeParse(firstSearchParam(query.page)).data ?? 1;
  const { bookings, pagination } = await bookingService
    .getHistory(token, page)
    .catch((error: unknown) => {
      if (error instanceof WorkoraHttpError && error.status === 401)
        redirect(AppRoutes.loginFor(AppRoutes.bookings));
      throw error;
    });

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
          getPageHref={(nextPage) => `${AppRoutes.bookings}?page=${nextPage}`}
        />
      </ContentContainer>
    </>
  );
}
