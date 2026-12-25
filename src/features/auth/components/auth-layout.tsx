import Link from "next/link";
import type { ReactNode } from "react";
import { Brand } from "@/shared/components/layout/brand";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";

type AuthLayoutProps = {
  children: ReactNode;
};

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <>
      <a href="#auth-content" className="skip-link">
        ข้ามไปยังเนื้อหา
      </a>
      <header className="border-b border-line bg-canvas text-brand">
        <ContentContainer
          contentWidth="narrow"
          className="flex min-h-16 flex-wrap items-center justify-between gap-2 py-2"
        >
          <Brand />
          <Link
            href={AppRoutes.home}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted transition-colors hover:bg-canvas hover:text-brand"
          >
            <Icon name="arrow" className="rotate-180 text-sm" />
            กลับหน้าแรก
          </Link>
        </ContentContainer>
      </header>
      <main
        id="auth-content"
        tabIndex={-1}
        className="grid flex-1 items-start px-4 pt-10 pb-12 outline-none sm:pt-16 sm:pb-20"
      >
        <div className="surface-panel mx-auto w-full max-w-[28rem] border-t-4 border-t-brand px-6 py-7 sm:px-8 sm:py-9">
          {children}
        </div>
      </main>
    </>
  );
}
