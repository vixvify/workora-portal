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
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 sm:mb-7">
      <div>
        <h2 className="text-2xl leading-tight font-medium tracking-tight text-brand sm:text-[2.15rem]">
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
          className="editorial-link text-brand hover:text-muted"
        >
          {link.label} <Icon name="arrow" className="text-sm" />
        </Link>
      )}
    </div>
  );
}
