import { ContentContainer } from "@/shared/components/layout/content-container";
import Link from "next/link";
import { Brand } from "./brand";
import { primaryLinks, supportLinks } from "@/shared/routes/routes";

export function Footer() {
  return (
    <footer className="bg-brand-deep text-white">
      <ContentContainer className="grid grid-cols-2 gap-x-8 gap-y-7 py-10 sm:grid-cols-[1fr_auto_auto] sm:gap-x-14 sm:py-12">
        <div className="col-span-2 sm:col-span-1">
          <Brand inverse />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/75">
            โต๊ะทำงาน ห้องประชุม และห้องส่วนตัวในกรุงเทพฯ
          </p>
        </div>
        <nav
          aria-label="บริการ"
          className="grid content-start gap-3 text-sm text-white/80"
        >
          <p className="mb-1 font-semibold text-accent">สำรวจ Workora</p>
          {primaryLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <nav
          aria-label="ความช่วยเหลือ"
          className="grid content-start gap-3 text-sm text-white/80"
        >
          <p className="mb-1 font-semibold text-accent">ช่วยเหลือ</p>
          {supportLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
      </ContentContainer>
    </footer>
  );
}
