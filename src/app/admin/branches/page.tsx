import { adminService } from "@/container";
import { AdminBranchList } from "@/features/admin/components/admin-catalog-list";
import { requireAdmin } from "@/features/admin/server/admin-session";

export default async function AdminBranchesPage() {
  const { token } = await requireAdmin();
  return <AdminBranchList branches={await adminService.getBranches(token)} />;
}
