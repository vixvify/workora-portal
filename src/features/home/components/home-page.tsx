import { ContentContainer } from "@/shared/components/layout/content-container";
import Image from "next/image";
import Link from "next/link";
import { BranchCard } from "@/features/branches/components/branch-card";
import type { Branch } from "@/features/branches/branch";
import type { Promotion } from "@/features/promotions/promotion.schema";
import { SpaceCard } from "@/features/spaces/components/space-card";
import { SpaceSearchForm } from "@/features/spaces/components/space-search-form";
import { spaceTypes, type Space } from "@/features/spaces/space";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { AppRoutes } from "@/shared/routes/routes";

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
      <section className="bg-brand-deep text-white">
        <ContentContainer className="grid items-center gap-8 pt-10 pb-18 sm:pt-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:pt-11 lg:pb-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-accent">
              <Icon name="location" /> โคเวิร์กกิ้งสเปซในกรุงเทพฯ
            </p>
            <h1 className="text-[clamp(2.3rem,5vw,4.15rem)] leading-[1.18] font-bold tracking-tight">
              พื้นที่ทำงาน
              <br />
              <span className="text-accent">ในแบบของคุณ</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80">
              เลือกโต๊ะทำงาน ห้องประชุม หรือห้องส่วนตัวตามเวลาที่ต้องการ
              ในสาขาที่เดินทางสะดวก
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button href={AppRoutes.spaces} variant="accent">
                สำรวจพื้นที่ <Icon name="arrow" className="ml-2" />
              </Button>
              <Link
                href={AppRoutes.branches}
                className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold hover:underline"
              >
                ดูสาขาทั้งหมด
              </Link>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand">
            <Image
              src="/images/workora/hero.webp"
              alt="โคเวิร์กกิ้งสเปซที่มีโต๊ะทำงานไม้และหน้าต่างบานใหญ่"
              fill
              preload
              sizes="(min-width: 1024px) 52vw, 95vw"
              className="object-cover"
            />
          </div>
        </ContentContainer>
      </section>

      <ContentContainer className="relative -mt-10">
        <SpaceSearchForm branches={branches} today={today} compact />
      </ContentContainer>

      <section>
        <ContentContainer className="pt-9 pb-10">
          <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {Object.entries(spaceTypes).map(([type, { label, icon }]) => (
              <Link
                key={type}
                href={`${AppRoutes.spaces}?type=${type}`}
                className="surface-panel group flex items-center gap-3 p-3.5 text-brand hover:border-brand"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand/8 text-xl">
                  <Icon name={icon} />
                </span>
                <span className="flex-1 text-sm font-bold">{label}</span>
                <Icon name="arrow" className="text-lg" />
              </Link>
            ))}
          </div>
          {spaces.length > 0 && (
            <>
              <SectionHeading
                title="พื้นที่แนะนำ"
                link={{ href: AppRoutes.spaces, label: "ดูพื้นที่ทั้งหมด" }}
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
          <ContentContainer className="py-10 sm:py-14">
            <SectionHeading
              title="สาขาแนะนำ"
              description="เลือกสาขาตามย่านและเส้นทางที่คุณใช้"
              link={{ href: AppRoutes.branches, label: "ดูสาขาทั้งหมด" }}
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {branches.slice(0, 3).map((branch) => (
                <BranchCard key={branch.id} branch={branch} />
              ))}
            </div>
          </ContentContainer>
        </section>
      )}

      {promotion && (
        <section>
          <ContentContainer className="py-10 sm:py-14">
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand px-6 py-7 text-white sm:flex-row sm:items-center sm:px-9">
              <div>
                <p className="text-sm font-bold text-accent">
                  {promotion.offer}
                </p>
                <h2 className="mt-2 text-2xl font-bold">{promotion.title}</h2>
                <p className="mt-2 text-sm text-white/80">
                  {promotion.description}
                </p>
              </div>
              <Button href={AppRoutes.promotions} variant="accent">
                ดูโปรโมชั่น <Icon name="arrow" className="ml-2" />
              </Button>
            </div>
          </ContentContainer>
        </section>
      )}
    </>
  );
}
