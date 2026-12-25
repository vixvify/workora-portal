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
    primaryLinks.map(({ href, label }) => {
      const active = pathname === href || pathname.startsWith(`${href}/`);
      return (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className={
            mobile
              ? `px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-brand/8 font-semibold text-brand"
                    : "font-medium text-ink hover:bg-canvas"
                }`
              : `border-b-2 px-0 py-2 text-sm whitespace-nowrap transition-colors ${
                  active
                    ? "border-brand font-semibold text-brand"
                    : "border-transparent font-medium text-muted hover:border-line hover:text-brand"
                }`
          }
        >
          {label}
        </Link>
      );
    });

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-canvas text-brand">
        <ContentContainer className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8 xl:gap-12">
            <Brand />
            <nav
              aria-label="เมนูหลัก"
              className="hidden items-center gap-5 lg:flex xl:gap-7"
            >
              {renderPrimaryLinks(false)}
            </nav>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={AppRoutes.contact}
              className={`px-2 py-2 text-sm whitespace-nowrap transition-colors ${
                pathname === AppRoutes.contact
                  ? "font-semibold text-brand underline underline-offset-4"
                  : "font-medium text-muted hover:text-ink"
              }`}
            >
              ติดต่อเรา
            </Link>

            {userName ? (
              <div className="flex items-center gap-2 border-l border-line pl-3">
                {isAdmin && <Button href={AdminRoutes.home} variant="ghost" size="small">จัดการระบบ</Button>}
                <Link
                  href={AppRoutes.bookings}
                  aria-current={
                    pathname === AppRoutes.bookings ? "page" : undefined
                  }
                  className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                    pathname === AppRoutes.bookings
                      ? "bg-accent text-brand"
                      : "text-brand hover:bg-wash"
                  }`}
                >
                  <Icon name="booking" className="text-base" />
                  การจองของฉัน
                </Link>
                <span
                  className="h-9 max-w-32 truncate border-l border-line pl-3 text-sm leading-9 font-medium text-ink"
                  title={userName}
                >
                  {userName}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="small"
                  onClick={() => setLogoutOpen(true)}
                  className="gap-1.5 text-muted hover:text-danger"
                >
                  <Icon name="logout" className="text-base" />
                  ออกจากระบบ
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 border-l border-line pl-3">
                <Button
                  href={AppRoutes.login}
                  variant="outline"
                  size="small"
                  className="gap-2"
                >
                  เข้าสู่ระบบ
                  <Icon name="arrow" />
                </Button>
              </div>
            )}
          </div>

          <details key={pathname} className="relative lg:hidden">
            <summary
              aria-label="เปิดเมนู"
              className="grid size-11 cursor-pointer list-none place-items-center rounded-sm border border-line text-xl text-brand hover:border-brand [&::-webkit-details-marker]:hidden"
            >
              <Icon name="menu" />
            </summary>
            <nav
              aria-label="เมนูบนมือถือ"
              className="surface-panel absolute top-13 right-0 grid w-64 max-w-[calc(100vw-2.5rem)] gap-1 border-t-2 border-t-brand p-3 shadow-md"
            >
              <Link
                href={AppRoutes.home}
                className={`rounded-lg px-3 py-2 text-sm ${
                  pathname === AppRoutes.home
                    ? "bg-brand/8 font-semibold text-brand"
                    : "font-medium text-ink hover:bg-canvas"
                }`}
              >
                หน้าแรก
              </Link>
              {renderPrimaryLinks(true)}
              {supportLinks.map(({ href, label }) => (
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
                    <div className="px-3 text-xs font-semibold text-ink">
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
                  <Button href={AppRoutes.login} variant="primary" size="small">
                    เข้าสู่ระบบ
                  </Button>
                )}
              </div>
            </nav>
          </details>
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
