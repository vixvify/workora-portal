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
        <h2 className="text-2xl font-bold tracking-tight sm:text-[2rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      {link && (
        <Link
          href={link.href}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand hover:underline"
        >
          {link.label} <Icon name="arrow" />
        </Link>
      )}
    </div>
  );
}
