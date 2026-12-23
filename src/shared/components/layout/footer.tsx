import { ContentContainer } from "@/shared/components/layout/content-container";
import Link from "next/link";
import { Brand } from "./brand";
import { primaryLinks, supportLinks } from "@/shared/routes/routes";

export function Footer() {
  return (
    <footer className="border-t border-line bg-brand-deep text-white">
      <ContentContainer className="grid gap-8 py-10 sm:grid-cols-[1fr_auto_auto] sm:gap-14">
        <div>
          <Brand />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
            โต๊ะทำงาน ห้องประชุม และห้องส่วนตัวในกรุงเทพฯ
          </p>
        </div>
        <nav
          aria-label="บริการ"
          className="grid content-start gap-3 text-sm text-white/80"
        >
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
