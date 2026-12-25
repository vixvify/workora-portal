import { adminService } from "@/container";
import { AdminBookingsQuerySchema } from "@/features/admin/admin.schema";
import { AdminSpaceList } from "@/features/admin/components/admin-catalog-list";
import { requireAdmin } from "@/features/admin/server/admin-session";
import type { SearchParams } from "@/shared/types/search-params";

type PageProps = Readonly<{ searchParams: Promise<SearchParams> }>;

export default async function AdminSpacesPage({ searchParams }: PageProps) {
  const { token } = await requireAdmin();
  const { branch } = AdminBookingsQuerySchema.pick({ branch: true }).parse(await searchParams);
  const [spaces, branches] = await Promise.all([adminService.getSpaces(token, branch), adminService.getBranches(token)]);
  return <AdminSpaceList spaces={spaces} branches={branches} branch={branch} />;
}
