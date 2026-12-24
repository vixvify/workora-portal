import Link from "next/link";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { AppRoutes } from "@/shared/routes/routes";

export function PageHeading({
  title,
  description,
  parent,
}: Readonly<{
  title: string;
  description?: string;
  parent?: { href: string; label: string };
}>) {
  return (
    <div className="border-b border-line bg-surface">
      <ContentContainer className="py-7 sm:py-9">
        <nav
          aria-label="เส้นทางหน้า"
          className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-muted sm:text-sm"
        >
          <Link href={AppRoutes.home} className="transition-colors hover:text-brand hover:underline">
            หน้าแรก
          </Link>
          <span aria-hidden="true" className="text-line">
            /
          </span>
          {parent && (
            <>
              <Link
                href={parent.href}
                className="transition-colors hover:text-brand hover:underline"
              >
                {parent.label}
              </Link>
              <span aria-hidden="true" className="text-line">
                /
              </span>
            </>
          )}
          <span aria-current="page" className="font-semibold text-brand">
            {title}
          </span>
        </nav>
        <h1 className="text-2xl leading-tight font-bold tracking-tight text-ink sm:text-[2.125rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </ContentContainer>
    </div>
  );
}
