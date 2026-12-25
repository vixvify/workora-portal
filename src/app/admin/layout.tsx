import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { requireAdmin } from "@/features/admin/server/admin-session";

export const metadata: Metadata = { title: "จัดการระบบ", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { user } = await requireAdmin();
  return <AdminShell userName={user.name}>{children}</AdminShell>;
}
