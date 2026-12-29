"use client";

import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import Link from "next/link";
import { unstable_rethrow, usePathname, useRouter } from "next/navigation";
import { useState, useTransition, type MouseEvent } from "react";
import { toast } from "sonner";
import { AdminRoutes } from "@/features/admin/admin.routes";
import { AUTH_NOTICES } from "@/features/auth/auth.constants";
import { logoutAction } from "@/features/auth/server/auth.actions";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes, primaryLinks } from "@/shared/routes/routes";
import { Brand } from "./brand";

type NavbarProps = {
  userName?: string;
  isAdmin?: boolean;
};

export function Navbar({ userName, isAdmin }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [drawer, setDrawer] = useState(false);
  const requestLogout = () => {
    setAnchor(null);
    setDrawer(false);
    setLogoutOpen(true);
  };
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [logoutPending, startLogoutTransition] = useTransition();

  const handleConfirmLogout = () => {
    startLogoutTransition(async () => {
      try {
        const result = await logoutAction();
        setLogoutOpen(false);
        if (result.message) {
          toast.error(result.message);
          return;
        }

        toast.success(AUTH_NOTICES["logged-out"]);
        router.replace(AppRoutes.login);
        router.refresh();
      } catch (error) {
        unstable_rethrow(error);
        toast.error(AUTH_NOTICES["logout-failed"]);
      }
    });
  };

  const links = [
    { href: AppRoutes.home, label: "หน้าแรก" },
    ...primaryLinks,
    { href: AppRoutes.contact, label: "ติดต่อเรา" },
  ];
  const active = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="sticky top-0 z-30 bg-canvas/95 text-ink backdrop-blur-xl">
        <ContentContainer className="flex h-17 items-center justify-between gap-4 lg:h-21">
          <Brand />
          <nav
            aria-label="เมนูหลัก"
            className="hidden items-center gap-5 lg:flex xl:gap-8"
          >
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={active(href) ? "page" : undefined}
                className={`relative py-2 text-[0.97rem] whitespace-nowrap transition-colors ${active(href) ? "font-semibold text-brand after:absolute after:right-1/4 after:bottom-0 after:left-1/4 after:h-[3px] after:rounded-full after:bg-brand" : "font-medium text-ink/80 hover:text-brand"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            {userName ? (
              <>
                <Button
                  href={AppRoutes.bookings}
                  size="small"
                  className="gap-2"
                >
                  <Icon name="booking" className="text-lg" /> การจองของฉัน
                </Button>
                <Button
                  variant="ghost"
                  onClick={(event: MouseEvent<HTMLButtonElement>) =>
                    setAnchor(event.currentTarget)
                  }
                  aria-expanded={!!anchor}
                  aria-haspopup="menu"
                  aria-controls={anchor ? "account-menu" : undefined}
                  className="gap-1.5 px-3 text-ink"
                >
                  <span className="max-w-24 truncate" title={userName}>
                    {userName}
                  </span>
                  <Icon
                    name="chevron"
                    className={
                      anchor ? "-rotate-90 text-sm" : "rotate-90 text-sm"
                    }
                  />
                </Button>
                <Menu
                  id="account-menu"
                  anchorEl={anchor}
                  open={!!anchor}
                  onClose={() => setAnchor(null)}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                  slotProps={{ paper: { sx: { minWidth: 190, mt: 1 } } }}
                >
                  {isAdmin && (
                    <MenuItem
                      component={Link}
                      href={AdminRoutes.home}
                      onClick={() => setAnchor(null)}
                    >
                      จัดการระบบ
                    </MenuItem>
                  )}
                  <MenuItem
                    className="gap-2 text-danger"
                    onClick={requestLogout}
                  >
                    <Icon name="logout" /> ออกจากระบบ
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button
                  href={AppRoutes.login}
                  variant="ghost"
                  className="text-ink"
                >
                  เข้าสู่ระบบ
                </Button>
                <Button href={AppRoutes.register} className="gap-2">
                  สมัครสมาชิก{" "}
                  <Icon name="arrow" className="-rotate-45 text-lg" />
                </Button>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              href={userName ? AppRoutes.bookings : AppRoutes.login}
              size="small"
            >
              {userName ? "การจองของฉัน" : "เข้าสู่ระบบ"}
            </Button>
            <IconButton
              color="primary"
              aria-label="เปิดเมนู"
              aria-expanded={drawer}
              onClick={() => setDrawer(true)}
              className="border border-line"
            >
              <Icon name="menu" />
            </IconButton>
            <Drawer
              anchor="right"
              open={drawer}
              onClose={() => setDrawer(false)}
              slotProps={{ paper: { className: "w-80 max-w-[92vw] p-5" } }}
            >
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-4">
                <span className="truncate text-lg font-semibold text-brand">
                  {userName ?? "Workora"}
                </span>
                <IconButton
                  aria-label="ปิดเมนู"
                  onClick={() => setDrawer(false)}
                >
                  <Icon name="plus" className="rotate-45" />
                </IconButton>
              </div>
              <List
                component="nav"
                aria-label="เมนูบนมือถือ"
                onClick={() => setDrawer(false)}
              >
                {[
                  ...links,
                  { href: AppRoutes.faq, label: "คำถามที่พบบ่อย" },
                  ...(userName
                    ? [{ href: AppRoutes.bookings, label: "การจองของฉัน" }]
                    : []),
                  ...(isAdmin
                    ? [{ href: AdminRoutes.home, label: "จัดการระบบ" }]
                    : []),
                ].map(({ href, label }) => (
                  <ListItemButton
                    key={href}
                    component={Link}
                    href={href}
                    selected={active(href)}
                    aria-current={active(href) ? "page" : undefined}
                    className="min-h-12 rounded-xl font-medium"
                  >
                    {label}
                  </ListItemButton>
                ))}
              </List>
              <div
                className="mt-3 grid border-t border-line pt-4"
                onClick={() => setDrawer(false)}
              >
                {userName ? (
                  <Button
                    variant="outline"
                    onClick={requestLogout}
                    className="gap-2 border-danger/30 text-danger"
                  >
                    <Icon name="logout" />
                    ออกจากระบบ
                  </Button>
                ) : (
                  <Button href={AppRoutes.register}>สมัครสมาชิก</Button>
                )}
              </div>
            </Drawer>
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
