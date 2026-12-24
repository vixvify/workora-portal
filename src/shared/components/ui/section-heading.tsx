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
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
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
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/8"
        >
          {link.label} <Icon name="arrow" className="text-sm" />
        </Link>
      )}
    </div>
  );
}
