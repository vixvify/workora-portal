import { adminService } from "@/container";
import { AdminBookingsQuerySchema } from "@/features/admin/admin.schema";
import { AdminBookingList } from "@/features/admin/components/admin-booking-list";
import { requireAdmin } from "@/features/admin/server/admin-session";
import type { SearchParams } from "@/shared/types/search-params";

type PageProps = Readonly<{ searchParams: Promise<SearchParams> }>;

export default async function AdminBookingsPage({ searchParams }: PageProps) {
  const { token } = await requireAdmin();
  const { branch, date, page = 1 } = AdminBookingsQuerySchema.parse(await searchParams);
  const [result, branches] = await Promise.all([
    adminService.getBookings(token, page, branch, date),
    adminService.getBranches(token),
  ]);
  return <AdminBookingList result={result} branches={branches} branch={branch} date={date} />;
}
