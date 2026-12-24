import Image from "next/image";
import Link from "next/link";
import type { Branch } from "@/features/branches/branch";
import { BranchCard } from "@/features/branches/components/branch-card";
import type { Promotion } from "@/features/promotions/promotion.schema";
import { SpaceCard } from "@/features/spaces/components/space-card";
import { SpaceSearchForm } from "@/features/spaces/components/space-search-form";
import { spaceTypes, type Space, type SpaceType } from "@/features/spaces/space";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { AppRoutes } from "@/shared/routes/routes";

const spaceTypeDescriptions: Record<SpaceType, string> = {
  desk: "พื้นที่เปิดพร้อมปลั๊กและ Wi-Fi ความเร็วสูง",
  meeting: "รองรับการประชุมทีม พร้อมจอและไวท์บอร์ด",
  office: "ห้องทำงานเป็นสัดส่วน เงียบสงบสำหรับทีม",
};

export function HomePage({
  branches,
  spaces,
  promotion,
  today,
}: Readonly<{
  branches: readonly Branch[];
  spaces: readonly Space[];
  promotion?: Promotion;
  today: string;
}>) {
  const branchNames = new Map(branches.map(({ id, name }) => [id, name]));

  return (
    <>
      <section className="relative overflow-hidden bg-brand-deep bg-[radial-gradient(ellipse_at_top_right,rgb(232_191_136/0.14),transparent_55%)] text-white">
        <ContentContainer className="grid items-center gap-8 pt-10 pb-16 sm:pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pt-12 lg:pb-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium tracking-wide text-accent">
              <Icon name="location" className="text-sm" /> โคเวิร์กกิ้งสเปซใจกลางกรุงเทพฯ
            </p>
            <h1 className="text-[clamp(2.2rem,4.6vw,3.75rem)] leading-[1.16] font-bold tracking-tight">
              พื้นที่ทำงาน
              <br />
              <span className="text-accent">ที่ลงตัวกับทุกจังหวะ</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/80">
              จองโต๊ะทำงาน ห้องประชุม หรือห้องส่วนตัวแบบรายชั่วโมง
              เลือกเวลาและสาขาที่เดินทางสะดวกได้ทันที
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Button href={AppRoutes.spaces} variant="accent" className="gap-2">
                สำรวจพื้นที่ว่าง <Icon name="arrow" className="text-base" />
              </Button>
              <Link
                href={AppRoutes.branches}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-accent"
              >
                ดูสาขาทั้งหมด
              </Link>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand shadow-2xl ring-1 ring-white/15">
            <Image
              src="/images/workora/hero.webp"
              alt="โคเวิร์กกิ้งสเปซที่มีโต๊ะทำงานไม้และหน้าต่างบานใหญ่"
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 95vw"
              className="object-cover"
            />
          </div>
        </ContentContainer>
      </section>

      <ContentContainer className="relative z-10 -mt-8">
        <div className="rounded-2xl shadow-lg shadow-brand-deep/8">
          <SpaceSearchForm branches={branches} today={today} compact />
        </div>
      </ContentContainer>

      <section>
        <ContentContainer className="py-10 sm:py-12">
          <div className="mb-12 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {(Object.entries(spaceTypes) as [SpaceType, (typeof spaceTypes)[SpaceType]][]).map(
              ([type, { label, icon }]) => (
                <Link
                  key={type}
                  href={`${AppRoutes.spaces}?type=${type}`}
                  className="surface-panel group flex items-center gap-3.5 p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand/8 text-xl text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon name={icon} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-ink">
                      {label}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-muted">
                      {spaceTypeDescriptions[type]}
                    </span>
                  </div>
                  <Icon
                    name="arrow"
                    className="shrink-0 text-base text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </Link>
              ),
            )}
          </div>

          {spaces.length > 0 && (
            <>
              <SectionHeading
                title="พื้นที่แนะนำ"
                description="คัดสรรพื้นที่ยอดนิยมพร้อมเข้าใช้งานได้ทันที"
                link={{ href: AppRoutes.spaces, label: "ดูพื้นที่ทั้งหมด" }}
              />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {spaces.slice(0, 3).map((space) => (
                  <SpaceCard
                    key={space.id}
                    space={space}
                    branchName={branchNames.get(space.branchId)}
                  />
                ))}
              </div>
            </>
          )}
        </ContentContainer>
      </section>

      {branches.length > 0 && (
        <section className="border-y border-line bg-surface">
          <ContentContainer className="py-12 sm:py-14">
            <SectionHeading
              title="สาขาของเรา"
              description="เลือกสาขาที่ใกล้รถไฟฟ้าและเหมาะกับเส้นทางของคุณ"
              link={{ href: AppRoutes.branches, label: "ดูสาขาทั้งหมด" }}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {branches.slice(0, 3).map((branch) => (
                <BranchCard key={branch.id} branch={branch} />
              ))}
            </div>
          </ContentContainer>
        </section>
      )}

      {promotion && (
        <section>
          <ContentContainer className="py-12 sm:py-14">
            <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-brand px-6 py-8 text-white shadow-sm sm:flex-row sm:items-center sm:px-10">
              <div className="max-w-xl">
                <p className="inline-flex rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                  {promotion.offer}
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight">
                  {promotion.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {promotion.description}
                </p>
              </div>
              <Button
                href={AppRoutes.promotions}
                variant="accent"
                className="shrink-0 gap-2"
              >
                ดูโปรโมชั่น <Icon name="arrow" className="text-base" />
              </Button>
            </div>
          </ContentContainer>
        </section>
      )}
    </>
  );
}
