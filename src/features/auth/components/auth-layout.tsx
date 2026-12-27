import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Brand } from "@/shared/components/layout/brand";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#auth-content" className="skip-link">ข้ามไปยังเนื้อหา</a>
      <header>
        <ContentContainer className="flex min-h-19 items-center justify-between gap-2">
          <Brand />
          <Link href={AppRoutes.home}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted hover:text-brand">
            <Icon name="arrow" className="rotate-180" /> กลับหน้าแรก
          </Link>
        </ContentContainer>
      </header>
      <main id="auth-content" tabIndex={-1} className="flex flex-1 pb-6 outline-none">
        <ContentContainer className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.05fr]">
          <div className="relative hidden min-h-[38rem] overflow-hidden rounded-[2rem] bg-brand-deep lg:block">
            <Image src="/images/workora/hero.webp" alt="พื้นที่ทำงาน Workora ข้างหน้าต่าง" fill
              preload sizes="48vw" className="object-cover" />
            <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-brand-deep/95 via-transparent p-12 text-white">
              <p className="text-[clamp(2.5rem,4vw,4rem)] leading-[1.2] font-semibold">
                พื้นที่ทำงาน<br /><span className="text-accent">ในแบบของคุณ</span>
              </p>
            </div>
          </div>
          <section className="mx-auto w-full max-w-[28rem] self-center py-8 sm:py-12">{children}</section>
        </ContentContainer>
      </main>
    </>
  );
}
