import { notFound } from "next/navigation";
import { adminService } from "@/container";
import { AdminCatalogForm } from "@/features/admin/components/admin-catalog-form";
import { requireAdmin } from "@/features/admin/server/admin-session";
import { PublicIdSchema } from "@/shared/lib/validation";

type PageProps = Readonly<{ params: Promise<{ id: string }> }>;

export default async function AdminSpacePage({ params }: PageProps) {
  const { token } = await requireAdmin();
  const { id } = await params;
  if (id !== "new" && !PublicIdSchema.safeParse(id).success) notFound();

  const branches = await adminService.getBranches(token);
  if (id === "new") return <AdminCatalogForm kind="spaces" branches={branches} />;

  const record = await adminService.getSpace(token, id);
  if (!record) notFound();
  return <AdminCatalogForm kind="spaces" branches={branches} record={record} />;
}
