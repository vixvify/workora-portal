"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { AdminRoutes } from "@/features/admin/admin.routes";
import { AUTH_NOTICES } from "@/features/auth/auth.constants";
import { logoutAction } from "@/features/auth/server/auth.actions";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes, primaryLinks, supportLinks } from "@/shared/routes/routes";
import { Brand } from "./brand";

type NavbarProps = {
  userName?: string;
  isAdmin?: boolean;
};

export function Navbar({ userName, isAdmin }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [logoutPending, startLogoutTransition] = useTransition();

  const handleConfirmLogout = () => {
    startLogoutTransition(async () => {
      const result = await logoutAction();
      setLogoutOpen(false);
      if (result.message) {
        toast.error(result.message);
        return;
      }

      toast.success(AUTH_NOTICES["logged-out"]);
      router.replace(AppRoutes.login);
      router.refresh();
    });
  };

  const renderPrimaryLinks = (mobile = false) =>
    [{ href: AppRoutes.home, label: "หน้าแรก" }, ...primaryLinks, { href: AppRoutes.contact, label: "ติดต่อเรา" }].map(({ href, label }) => {
      const active = pathname === href || pathname.startsWith(`${href}/`);
      return (
        <Link
          key={href}
          href={href}
          aria-current={active ? "page" : undefined}
          className={
            mobile
              ? `rounded-xl px-3 py-2.5 text-base transition-colors ${
                  active
                    ? "bg-brand/8 font-semibold text-brand"
                    : "font-medium text-ink hover:bg-canvas"
                }`
              : `relative py-2 text-[0.97rem] whitespace-nowrap transition-colors ${
                  active
                    ? "font-semibold text-brand after:absolute after:right-1/4 after:bottom-0 after:left-1/4 after:h-[3px] after:rounded-full after:bg-brand"
                    : "font-medium text-ink/80 hover:text-brand"
                }`
          }
        >
          {label}
        </Link>
      );
    });

  return (
    <>
      <header className="sticky top-0 z-30 bg-canvas/95 text-ink backdrop-blur-xl">
        <ContentContainer className="flex h-17 items-center justify-between gap-4 lg:h-21">
          <Brand />
          <nav aria-label="เมนูหลัก" className="hidden items-center gap-5 lg:flex xl:gap-8">
            {renderPrimaryLinks()}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            {userName ? (
              <>
                <Button href={AppRoutes.bookings} size="small" className="gap-2">
                  <Icon name="booking" className="text-lg" /> การจองของฉัน
                </Button>
                <details key={pathname} className="group relative">
                  <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full px-3 py-2 font-medium hover:bg-wash [&::-webkit-details-marker]:hidden">
                    <span className="max-w-24 truncate" title={userName}>{userName}</span>
                    <Icon name="chevron" className="rotate-90 text-sm group-open:-rotate-90" />
                  </summary>
                  <div className="surface-panel absolute top-13 right-0 grid w-48 gap-1 p-2 shadow-lg">
                    {isAdmin && <Button href={AdminRoutes.home} variant="ghost">จัดการระบบ</Button>}
                    <Button variant="ghost" onClick={() => setLogoutOpen(true)} className="gap-2 text-danger">
                      <Icon name="logout" /> ออกจากระบบ
                    </Button>
                  </div>
                </details>
              </>
            ) : (
              <>
                <Button href={AppRoutes.login} variant="ghost" className="text-ink">เข้าสู่ระบบ</Button>
                <Button href={AppRoutes.register} className="gap-2">สมัครสมาชิก <Icon name="arrow" className="-rotate-45 text-lg" /></Button>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <Button href={userName ? AppRoutes.bookings : AppRoutes.login} size="small">
              {userName ? "การจองของฉัน" : "เข้าสู่ระบบ"}
            </Button>
            <details key={pathname} className="relative">
              <summary
                aria-label="เปิดเมนู"
                className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-line text-xl text-brand [&::-webkit-details-marker]:hidden"
              >
                <Icon name="menu" />
              </summary>
              <nav
                aria-label="เมนูบนมือถือ"
                className="surface-panel absolute top-13 right-0 grid max-h-[calc(100dvh-5rem)] w-72 max-w-[calc(100vw-2rem)] gap-1 overflow-auto p-3 shadow-xl"
              >
              {renderPrimaryLinks(true)}
              {supportLinks.filter(({ href }) => href !== AppRoutes.contact).map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`rounded-lg px-3 py-2 text-sm ${
                    pathname === href
                      ? "bg-brand/8 font-semibold text-brand"
                      : "font-medium text-ink hover:bg-canvas"
                  }`}
                >
                  {label}
                </Link>
              ))}

              <div className="mt-2 grid gap-2 border-t border-line pt-3">
                {userName ? (
                  <>
                    <div className="truncate px-3 text-sm font-semibold text-ink">
                      {userName}
                    </div>
                    {isAdmin && <Button href={AdminRoutes.home} variant="outline" size="small">จัดการระบบ</Button>}
                    <Link
                      href={AppRoutes.bookings}
                      className="inline-flex items-center gap-2 rounded-lg bg-brand/8 px-3 py-2 text-sm font-semibold text-brand"
                    >
                      <Icon name="booking" className="text-base" />
                      การจองของฉัน
                    </Link>
                    <Button
                      type="button"
                      variant="outline"
                      size="small"
                      onClick={() => setLogoutOpen(true)}
                      className="w-full justify-center gap-1.5 border-danger/30 text-danger"
                    >
                      <Icon name="logout" className="text-base" />
                      ออกจากระบบ
                    </Button>
                  </>
                ) : (
                  <Button href={AppRoutes.register} variant="primary" size="small">
                    สมัครสมาชิก
                  </Button>
                )}
              </div>
            </nav>
            </details>
          </div>
        </ContentContainer>
      </header>

      <ConfirmModal
        open={logoutOpen}
        busy={logoutPending}
        busyLabel="กำลังออกจากระบบ…"
        tone="danger"
        title="ออกจากระบบ"
        description="คุณต้องการออกจากระบบบัญชี Workora ใช่หรือไม่"
        confirmLabel="ออกจากระบบ"
        cancelLabel="อยู่ต่อ"
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutOpen(false)}
      />
    </>
  );
}
