import { ContentContainer } from "@/shared/components/layout/content-container";
import Link from "next/link";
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
      <ContentContainer className="py-9 sm:py-12">
        <nav
          aria-label="เส้นทางหน้า"
          className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted"
        >
          <Link href={AppRoutes.home} className="hover:underline">
            หน้าแรก
          </Link>
          <span aria-hidden="true">/</span>
          {parent && (
            <>
              <Link href={parent.href} className="hover:underline">
                {parent.label}
              </Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span aria-current="page" className="font-semibold text-brand">
            {title}
          </span>
        </nav>
        <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            {description}
          </p>
        )}
      </ContentContainer>
    </div>
  );
}
