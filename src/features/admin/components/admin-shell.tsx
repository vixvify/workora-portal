"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { AppRoutes } from "@/shared/routes/routes";
import { AdminRoutes } from "../admin.routes";

const links = [
  [AdminRoutes.home, "ภาพรวม"],
  [AdminRoutes.branches, "สาขา"],
  [AdminRoutes.spaces, "พื้นที่"],
  [AdminRoutes.bookings, "รายการจอง"],
  [AdminRoutes.memberships, "สมาชิก"],
  [AdminRoutes.content, "เนื้อหาเว็บไซต์"],
] as const;

export function AdminShell({ children, userName }: Readonly<{ children: ReactNode; userName: string }>) {
  const path = usePathname();
  return (
    <ContentContainer className="grid min-w-0 grid-cols-1 gap-6 py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 md:py-10">
      <aside className="self-start rounded-sm border border-line bg-surface p-4">
        <Link href={AdminRoutes.home} className="text-lg font-semibold text-brand">จัดการ Workora</Link>
        <p className="mt-1 truncate text-sm text-muted">{userName}</p>
        <nav aria-label="เมนูจัดการระบบ" className="mt-4 flex flex-wrap gap-1 border-t border-line pt-3 md:grid">
          {links.map(([href, label]) => (
            <Link key={href} href={href}
              aria-current={path === href || (href !== AdminRoutes.home && path.startsWith(href + "/")) ? "page" : undefined}
              className="rounded-sm px-3 py-2 text-sm font-medium text-ink hover:bg-wash hover:text-brand aria-[current=page]:bg-brand aria-[current=page]:text-surface">
              {label}
            </Link>
          ))}
        </nav>
        <Link href={AppRoutes.home} className="mt-3 inline-block border-t border-line px-3 pt-3 text-sm text-brand underline-offset-4 hover:underline">
          กลับหน้าหลัก
        </Link>
      </aside>
      <main className="min-w-0">{children}</main>
    </ContentContainer>
  );
}
