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
      <header className="border-b border-line">
        <ContentContainer
          contentWidth="narrow"
          className="flex min-h-16 flex-wrap items-center justify-between gap-2 py-2"
        >
          <Brand />
          <Link
            href={AppRoutes.home}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-brand"
          >
            <Icon name="arrow" className="rotate-180" />
            กลับหน้าแรก
          </Link>
        </ContentContainer>
      </header>
      <main
        id="auth-content"
        tabIndex={-1}
        className="grid flex-1 items-center px-4 py-7 outline-none sm:py-12"
      >
        <div className="surface-panel mx-auto w-full max-w-[29rem] px-5 py-6 shadow-sm sm:px-8 sm:py-8">
          {children}
        </div>
      </main>
    </>
  );
}
