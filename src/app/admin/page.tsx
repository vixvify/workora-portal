import { adminService } from "@/container";
import { AdminOverview } from "@/features/admin/components/admin-overview";
import { requireAdmin } from "@/features/admin/server/admin-session";
import { bangkokToday } from "@/shared/lib/format";

export default async function AdminPage() {
  const { token } = await requireAdmin();
  const today = bangkokToday();
  const [overview, bookings] = await Promise.all([
    adminService.getOverview(token),
    adminService.getBookings(token, { filter: "Upcoming", date: today }),
  ]);
  return <AdminOverview today={today} overview={overview} bookings={bookings.items} />;
}
