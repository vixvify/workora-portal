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
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-wash">
        <MediaImage
          src={space.image}
          alt={space.imageAlt}
          fill
          preload
          sizes="(min-width: 1024px) 57vw, 95vw"
          className="object-cover"
        />
      </div>
      <section className="surface-panel p-5 sm:p-7">
        <h2 className="text-2xl font-semibold text-ink">เกี่ยวกับพื้นที่</h2>
        <p className="mt-2.5 leading-relaxed text-muted">{space.description}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-line py-3 text-sm">
          {branch && (
            <Link
              href={AppRoutes.branch(branch.id)}
              className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"
            >
              <Icon name="location" className="text-base" />
              {branch.name}
            </Link>
          )}
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Icon name="people" className="text-base" />
            รองรับ {formatNumber(space.capacity)} คน
          </span>
          <span className="ml-auto text-muted">
            <strong className="text-lg font-bold text-brand">
              ฿{formatNumber(space.hourlyPrice)}
            </strong>{" "}
            / ชม.
          </span>
        </div>

        <h3 className="mt-6 text-lg font-medium text-brand">
          สิ่งอำนวยความสะดวก
        </h3>
        <ul className="mt-3 grid gap-2.5 text-sm text-muted sm:grid-cols-2">
          {space.amenities.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent/50 text-sm text-brand">
                <Icon name="check" />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-line pt-5">
          <Button href={AppRoutes.contact} variant="outline" size="small">
            สอบถามข้อมูลเพิ่มเติม
          </Button>
        </div>
      </section>
    </div>
  );
}
