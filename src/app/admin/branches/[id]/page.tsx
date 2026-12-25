import { notFound } from "next/navigation";
import { adminService } from "@/container";
import { AdminCatalogForm } from "@/features/admin/components/admin-catalog-form";
import { requireAdmin } from "@/features/admin/server/admin-session";
import { PublicIdSchema } from "@/shared/lib/validation";

type PageProps = Readonly<{ params: Promise<{ id: string }> }>;

export default async function AdminBranchPage({ params }: PageProps) {
  const { token } = await requireAdmin();
  const { id } = await params;
  if (id === "new") return <AdminCatalogForm kind="branches" />;
  if (!PublicIdSchema.safeParse(id).success) notFound();

  const record = await adminService.getBranch(token, id);
  if (!record) notFound();
  return <AdminCatalogForm kind="branches" record={record} />;
}
