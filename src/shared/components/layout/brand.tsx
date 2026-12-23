import Link from "next/link";
import { AppRoutes } from "@/shared/routes/routes";

export function Brand() {
  return (
    <Link
      href={AppRoutes.home}
      aria-label="Workora หน้าแรก"
      className="inline-flex items-center gap-2.5"
    >
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-xl bg-accent text-lg leading-none font-bold text-brand-deep"
      >
        W
      </span>
      <span className="text-[1.6rem] leading-none font-bold tracking-[-0.055em]">
        workora<span className="text-accent">.</span>
      </span>
    </Link>
  );
}
