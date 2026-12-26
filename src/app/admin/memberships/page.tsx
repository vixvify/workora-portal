import { adminService } from "@/container";
import { MemberQuerySchema } from "@/features/admin/admin.schema";
import { AdminMemberList } from "@/features/admin/components/admin-member-list";
import { requireAdmin } from "@/features/admin/server/admin-session";
import type { SearchParams } from "@/shared/types/search-params";

export default async function AdminMembershipsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { token } = await requireAdmin();
  const filters = MemberQuerySchema.parse(await searchParams);
  const result = await adminService.getMembers(token, filters);
  return <AdminMemberList filters={filters} result={result} />;
}
