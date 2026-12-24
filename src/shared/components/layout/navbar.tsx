"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useTransition } from "react";
import { logoutAction } from "@/features/auth/server/auth.actions";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes, primaryLinks, supportLinks } from "@/shared/routes/routes";
import { Brand } from "./brand";

type NavbarProps = {
  userName?: string;
};

export function Navbar({ userName }: NavbarProps) {
  const pathname = usePathname();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [logoutPending, startLogoutTransition] = useTransition();

  const handleConfirmLogout = () => {
    startLogoutTransition(async () => {
      await logoutAction();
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
              ? `rounded-lg px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-brand/8 font-semibold text-brand"
                    : "font-medium text-ink hover:bg-canvas"
                }`
              : `rounded-lg px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-brand/8 font-semibold text-brand"
                    : "font-medium text-muted hover:bg-brand/5 hover:text-ink"
                }`
          }
        >
          {label}
        </Link>
      );
    });

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line/80 bg-canvas/92 backdrop-blur-md">
        <ContentContainer className="flex h-[70px] items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Brand />
            <nav aria-label="เมนูหลัก" className="hidden items-center gap-1 lg:flex">
              {renderPrimaryLinks(false)}
            </nav>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={AppRoutes.contact}
              className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                pathname === AppRoutes.contact
                  ? "bg-brand/8 font-semibold text-brand"
                  : "font-medium text-muted hover:text-ink"
              }`}
            >
              ติดต่อเรา
            </Link>

            {userName ? (
              <div className="flex items-center gap-2 border-l border-line pl-3">
                <Link
                  href={AppRoutes.bookings}
                  aria-current={pathname === AppRoutes.bookings ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    pathname === AppRoutes.bookings
                      ? "bg-brand text-white"
                      : "bg-brand/8 text-brand hover:bg-brand/14"
                  }`}
                >
                  <Icon name="booking" className="text-base" />
                  การจองของฉัน
                </Link>
                <span
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm font-medium text-ink"
                  title={userName}
                >
                  <span
                    aria-hidden="true"
                    className="grid size-5 place-items-center rounded-full bg-accent text-xs font-bold text-brand-deep"
                  >
                    {userName.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="max-w-28 truncate">{userName}</span>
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
                <Button href={AppRoutes.login} variant="outline" size="small">
                  เข้าสู่ระบบ
                </Button>
                <Button href={AppRoutes.spaces} size="small" className="gap-1.5">
                  สำรวจพื้นที่ <Icon name="arrow" className="text-sm" />
                </Button>
              </div>
            )}
          </div>

          <details key={pathname} className="relative lg:hidden">
            <summary
              aria-label="เปิดเมนู"
              className="grid size-10 cursor-pointer list-none place-items-center rounded-xl border border-line bg-surface text-xl text-brand transition-colors hover:border-brand/40 [&::-webkit-details-marker]:hidden"
            >
              <Icon name="menu" />
            </summary>
            <nav
              aria-label="เมนูบนมือถือ"
              className="surface-panel absolute top-12 right-0 grid w-64 gap-1 p-3 shadow-xl"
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
                    <div className="px-3 text-xs font-medium text-muted">
                      บัญชี: <strong className="text-ink">{userName}</strong>
                    </div>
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
