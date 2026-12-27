"use client";

import ListItemButton from "@mui/material/ListItemButton";
import { Button } from "@/shared/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Brand } from "@/shared/components/layout/brand";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";
import { AdminRoutes } from "../admin.routes";

const links = [
  [AdminRoutes.home, "ภาพรวม", "grid"],
  [AdminRoutes.branches, "สาขา", "location"],
  [AdminRoutes.spaces, "พื้นที่", "desk"],
  [AdminRoutes.bookings, "รายการจอง", "calendar"],
  [AdminRoutes.memberships, "สมาชิก", "people"],
  [AdminRoutes.content, "เนื้อหาเว็บไซต์", "layers"],
] as const;

type AdminShellProps = { children: ReactNode; userName: string };

export function AdminShell({ children, userName }: AdminShellProps) {
  const path = usePathname();
  return (
    <>
      <header className="border-b border-line bg-surface">
        <ContentContainer className="flex h-18 items-center justify-between gap-4">
          <Brand />
          <div className="flex items-center gap-4">
            <span className="hidden max-w-44 truncate text-sm font-semibold text-ink sm:block">
              {userName}
            </span>
            <Button
              size="small"
              variant="ghost"
              href={AppRoutes.home}
              className="inline-flex items-center gap-2 rounded-full bg-wash px-4 py-2 text-sm font-medium text-brand hover:bg-accent"
            >
              กลับหน้าหลัก <Icon name="arrow" className="-rotate-45" />
            </Button>
          </div>
        </ContentContainer>
      </header>
      <ContentContainer className="grid min-w-0 grid-cols-1 gap-6 py-5 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 md:py-9 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="self-start md:sticky md:top-6 md:rounded-3xl md:border md:border-line md:bg-surface md:p-4">
          <p className="hidden px-3 pt-2 pb-4 text-xs font-semibold tracking-[.14em] text-muted md:block">
            WORKORA ADMIN
          </p>
          <nav
            aria-label="เมนูจัดการระบบ"
            className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-surface p-1.5 md:grid-cols-1 md:border-0 md:p-0"
          >
            {links.map(([href, label, icon]) => (
              <ListItemButton
                component={Link}
                key={href}
                href={href}
                aria-current={
                  path === href ||
                  (href !== AdminRoutes.home && path.startsWith(href + "/"))
                    ? "page"
                    : undefined
                }
                className="flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[0.8rem] md:flex-row md:justify-start md:px-3 md:py-3 font-medium text-ink transition-colors hover:bg-wash aria-[current=page]:bg-brand aria-[current=page]:text-white md:gap-3 md:text-base"
              >
                <Icon name={icon} className="text-xl" /> {label}
              </ListItemButton>
            ))}
          </nav>
        </aside>
        <main className="min-w-0">{children}</main>
      </ContentContainer>
    </>
  );
}
