"use client";

import { ContentContainer } from "@/shared/components/layout/content-container";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/features/auth/server/auth.actions";
import { Brand } from "./brand";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { primaryLinks, AppRoutes, supportLinks } from "@/shared/routes/routes";

type NavbarProps = {
  userName?: string;
};

function AccountNavigation({ userName }: NavbarProps) {
  if (!userName) {
    return (
      <Button href={AppRoutes.login} variant="outline">
        เข้าสู่ระบบ
      </Button>
    );
  }

  return (
    <form action={logoutAction} className="flex flex-wrap items-center gap-2">
      <Link href={AppRoutes.bookings} className="text-sm font-semibold text-brand">
        การจองของฉัน
      </Link>
      <span
        className="max-w-28 truncate text-sm font-semibold text-brand"
        title={userName}
      >
        {userName}
      </span>
      <Button type="submit" variant="ghost">
        ออกจากระบบ
      </Button>
    </form>
  );
}

export function Navbar({ userName }: NavbarProps) {
  const pathname = usePathname();
  const primaryNav = primaryLinks.map(({ href, label }) => {
    const active = pathname === href || pathname.startsWith(`${href}/`);

    return (
      <Link
        key={href}
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        className={
          active
            ? "font-bold text-brand"
            : "font-medium text-muted hover:text-brand"
        }
      >
        {label}
      </Link>
    );
  });

  return (
    <header className="relative z-20 border-b border-line bg-canvas">
      <ContentContainer className="flex h-[72px] items-center justify-between gap-5">
        <Brand />
        <nav
          aria-label="เมนูหลัก"
          className="hidden items-center gap-8 text-sm lg:flex"
        >
          {primaryNav}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href={AppRoutes.contact}
            className="text-sm font-medium text-muted hover:text-brand"
          >
            ติดต่อเรา
          </Link>
          <Button href={AppRoutes.spaces}>
            ค้นหาพื้นที่ <Icon name="arrow" className="ml-2" />
          </Button>
          <AccountNavigation userName={userName} />
        </div>
        <details key={pathname} className="relative lg:hidden">
          <summary
            aria-label="เปิดเมนู"
            className="grid size-11 cursor-pointer list-none place-items-center rounded-lg border border-line text-xl text-brand [&::-webkit-details-marker]:hidden"
          >
            <Icon name="menu" />
          </summary>
          <nav
            aria-label="เมนูบนมือถือ"
            className="surface-panel absolute top-13 right-0 grid w-52 gap-4 p-5 shadow-lg"
          >
            <Link href={AppRoutes.home}>หน้าแรก</Link>
            {primaryNav}
            {supportLinks.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <AccountNavigation userName={userName} />
          </nav>
        </details>
      </ContentContainer>
    </header>
  );
}
