import Link from "next/link";
import { AppRoutes } from "@/shared/routes/routes";

export function Brand() {
  return (
    <Link
      href={AppRoutes.home}
      aria-label="Workora หน้าแรก"
      className="inline-flex w-fit shrink-0 items-center gap-2.5"
    >
      <span
        aria-hidden="true"
        className="grid size-[29px] shrink-0 place-items-center rounded-[3px] bg-accent text-brand-deep"
      >
        <span className="flex items-center gap-[2px] -skew-x-12">
          <span className="h-3 w-[4px] border-b-2 border-l-2 border-current" />
          <span className="mt-1 h-3 w-[7px] border-r-2 border-b-2 border-l-2 border-current" />
        </span>
      </span>
      <span className="text-[1.65rem] leading-none font-semibold tracking-[-0.055em]">
        workora
      </span>
    </Link>
  );
}
