import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { bookingService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { BookingPageSchema } from "@/features/bookings/booking.schema";
import { BookingHistory } from "@/features/bookings/components/booking-history";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";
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
  const { bookings, hasNextPage } = await bookingService
    .getHistory(token, page)
    .catch((error: unknown) => {
      if (error instanceof WorkoraHttpError && error.status === 401)
        redirect(AppRoutes.loginFor(AppRoutes.bookings));
      throw error;
    });

  return (
    <>
      <PageHeading title="การจองของฉัน" />
      <ContentContainer
        contentWidth="narrow"
        className="grid gap-5 py-8 sm:py-10"
      >
        {firstSearchParam(query.created) === "1" && (
          <p
            role="status"
            className="rounded-lg bg-success/10 p-3 text-sm text-success"
          >
            บันทึกการจองแล้ว
          </p>
        )}
        <BookingHistory bookings={bookings} />
        <nav aria-label="หน้าประวัติการจอง" className="flex flex-wrap gap-2">
          {page > 1 && (
            <Button
              href={`${AppRoutes.bookings}?page=${page - 1}`}
              variant="outline"
            >
              ก่อนหน้า
            </Button>
          )}
          {hasNextPage && (
            <Button
              href={`${AppRoutes.bookings}?page=${page + 1}`}
              variant="outline"
            >
              ถัดไป
            </Button>
          )}
          <Button href={AppRoutes.spaces} variant="ghost">
            ค้นหาพื้นที่
          </Button>
        </nav>
      </ContentContainer>
    </>
  );
}
