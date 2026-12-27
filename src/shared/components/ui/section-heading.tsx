import Link from "next/link";
import { Icon } from "./icon";

export function SectionHeading({
  title,
  description,
  link,
}: Readonly<{
  title: string;
  description?: string;
  link?: { href: string; label: string };
}>) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 sm:mb-6">
      <div>
        <h2 className="text-[1.52rem] leading-tight font-semibold tracking-tight text-ink sm:text-[2.05rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      {link && (
        <Link
          href={link.href}
          className="editorial-link text-brand hover:text-brand-deep max-sm:text-sm"
        >
          {link.label} <Icon name="arrow" className="text-lg" />
        </Link>
      )}
    </div>
  );
}
