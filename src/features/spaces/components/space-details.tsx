import Link from "next/link";
import type { Branch } from "@/features/branches/branch";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { MediaImage } from "@/shared/components/ui/media-image";
import { formatNumber } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import type { Space } from "../space";

type SpaceDetailsProps = {
  space: Space;
  branch?: Branch;
};

export function SpaceDetails({ space, branch }: SpaceDetailsProps) {
  return (
    <div className="grid gap-5">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-line">
        <MediaImage
          src={space.image}
          alt={space.imageAlt}
          fill
          preload
          sizes="(min-width: 1024px) 57vw, 95vw"
          className="object-cover"
        />
      </div>
      <section className="surface-panel p-5 sm:p-6">
        <h2 className="text-xl font-bold">เกี่ยวกับพื้นที่</h2>
        <p className="mt-3 leading-relaxed text-muted">{space.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          {branch && (
            <Link
              href={AppRoutes.branch(branch.id)}
              className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
            >
              <Icon name="location" />
              {branch.name}
            </Link>
          )}
          <span className="inline-flex items-center gap-2">
            <Icon name="people" />
            รองรับ {formatNumber(space.capacity)} คน
          </span>
          <span>
            <strong className="text-base text-brand">
              ฿{formatNumber(space.hourlyPrice)}
            </strong>{" "}
            / ชม.
          </span>
        </div>
        <h3 className="mt-6 font-bold">สิ่งอำนวยความสะดวก</h3>
        <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
          {space.amenities.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Icon name="check" className="text-brand" />
              {item}
            </li>
          ))}
        </ul>
        <Button href={AppRoutes.contact} className="mt-6">
          สอบถามพื้นที่นี้
        </Button>
      </section>
    </div>
  );
}
