import Link from "next/link";
import { AppRoutes } from "@/shared/routes/routes";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href={AppRoutes.home} aria-label="Workora หน้าแรก"
      className={`inline-flex w-fit shrink-0 items-center gap-2 ${inverse ? "text-white" : "text-brand-deep"}`}>
      <svg width="41" height="34" viewBox="0 0 44 36" fill="none" aria-hidden="true">
        <path d="M1 5h9l5 18 5-15h6l5 15 4-13h8L36 31h-9l-4-12-4 12h-9Z"
          fill={inverse ? "var(--color-accent)" : "var(--color-brand)"} />
        <path d="M32 1h11l-2 6H30Z" fill={inverse ? "white" : "#97CA36"} />
      </svg>
      <span className="text-[1.85rem] leading-none font-semibold tracking-[-0.052em]">workora</span>
    </Link>
  );
}
