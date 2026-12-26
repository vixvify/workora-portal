import { adminService } from "@/container";
import { ContentEditor } from "@/features/admin/components/content-editor";
import { requireAdmin } from "@/features/admin/server/admin-session";

export default async function AdminContentPage() {
  const { token } = await requireAdmin();
  const content = await adminService.getContent(token);
  return <ContentEditor initial={content} />;
}
