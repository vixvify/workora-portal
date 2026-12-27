import Image from "next/image";
import Link from "next/link";
import { formatNumber } from "@/shared/lib/format";
import { WorkspaceGallery } from "./workspace-gallery";
import { BranchCard } from "@/features/branches/components/branch-card";
import type { Branch } from "@/features/branches/branch";
import type { Promotion } from "@/features/promotions/promotion";
import { SpaceCard } from "@/features/spaces/components/space-card";
import { SpaceSearchForm } from "@/features/spaces/components/space-search-form";
import { spaceTypes, type Space } from "@/features/spaces/space";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { AppRoutes } from "@/shared/routes/routes";

const spaceCategories = [
  { type: "desk", image: "/images/workora/shared-desk.webp" },
  { type: "meeting", image: "/images/workora/meeting-room.webp" },
  { type: "office", image: "/images/workora/private-office.webp" },
] as const;

type HomePageProps = {
  branches: readonly Branch[];
  spaces: readonly Space[];
  promotion?: Promotion;
  today: string;
};

export function HomePage({
  branches,
  spaces,
  promotion,
  today,
}: HomePageProps) {
  const branchNames = new Map(branches.map(({ id, name }) => [id, name]));

  return (
    <>
      <section aria-labelledby="home-title">
        <ContentContainer>
          <div className="relative isolate flex min-h-95 items-center overflow-hidden rounded-[1.6rem] bg-brand-deep px-6 pt-8 pb-28 text-white sm:min-h-[clamp(27rem,37vw,32rem)] sm:rounded-[2rem] sm:px-[5%] sm:pt-12 sm:pb-24">
            <WorkspaceGallery />
            <div className="relative max-w-xl">
              <p className="mb-4 flex items-center gap-2 text-xs font-medium tracking-[0.15em] sm:mb-5 sm:text-sm">
                <Icon name="location" className="text-lg text-accent" /> BANGKOK, THAILAND
              </p>
              <h1 id="home-title" className="text-[clamp(2.25rem,9vw,3.5rem)] leading-[1.16] font-semibold tracking-[-0.025em] sm:text-[clamp(3.4rem,5vw,4.6rem)]">
                จองพื้นที่ทำงาน<br />
                <span className="relative inline-block text-accent">
                  ในแบบของคุณ
                  <svg aria-hidden="true" className="absolute -top-[12%] -right-[12%] w-[12%]" viewBox="0 0 54 53" fill="none">
                    <path d="M6 23Q11 12 14 4M20 31L43 12M28 44L50 40" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-4 max-w-[28rem] text-[0.98rem] leading-relaxed text-white/95 sm:mt-5 sm:text-lg">
                เลือกโต๊ะทำงาน ห้องประชุม หรือห้องส่วนตัว<br className="hidden sm:block" /> แล้วจองตามเวลาที่คุณต้องการ
              </p>
            </div>
          </div>
          <div id="find-a-space" className="relative z-10 mx-3 -mt-9 scroll-mt-24 sm:mx-[4.5%] sm:-mt-13">
            <h2 className="sr-only">ค้นหาพื้นที่ว่าง</h2>
            <SpaceSearchForm branches={branches} today={today} compact />
          </div>
        </ContentContainer>
      </section>

      <section>
        <ContentContainer className="py-11 sm:py-15">
          <SectionHeading title="เลือกประเภทพื้นที่" link={{ href: AppRoutes.spaces, label: "ดูพื้นที่ทั้งหมด" }} />
          <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
            {spaceCategories.map(({ type, image }) => {
              const rates = spaces.filter((space) => space.type === type).map((space) => space.hourlyPrice);
              return (
                <Link key={type} href={AppRoutes.spacesByType(type)}
                  className="group relative flex aspect-[2.1] items-end justify-between overflow-hidden rounded-[1.35rem] bg-brand-deep p-5 text-white sm:aspect-[1.3] sm:p-4 lg:aspect-[1.58] lg:p-6">
                  <Image src={image} alt="" fill sizes="(min-width: 640px) 33vw, 95vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                  <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="relative">
                    <h3 className="text-2xl font-semibold sm:text-xl lg:text-[1.7rem]">{spaceTypes[type].label}</h3>
                    {rates.length > 0 && <p className="mt-1 text-sm text-white/95 lg:text-base">เริ่มต้น ฿{formatNumber(Math.min(...rates))} / ชม.</p>}
                  </div>
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white text-xl text-brand transition-colors group-hover:bg-accent lg:size-11">
                    <Icon name="arrow" className="-rotate-45" />
                  </span>
                </Link>
              );
            })}
          </div>
        </ContentContainer>
      </section>

      {spaces.length > 0 && (
        <section className="bg-wash">
          <ContentContainer className="py-12 sm:py-16">
            <SectionHeading
              title="พื้นที่แนะนำ"
              link={{ href: AppRoutes.spaces, label: "สำรวจพื้นที่" }}
            />
            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {spaces.slice(0, 3).map((space) => (
                <SpaceCard
                  key={space.id}
                  space={space}
                  branchName={branchNames.get(space.branchId)}
                />
              ))}
            </div>
          </ContentContainer>
        </section>
      )}

      {branches.length > 0 && (
        <section>
          <ContentContainer className="py-12 sm:py-16">
            <SectionHeading
              title="สาขา Workora"
              link={{ href: AppRoutes.branches, label: "ดูสาขาทั้งหมด" }}
            />
            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {branches.slice(0, 3).map((branch) => (
                <BranchCard key={branch.id} branch={branch} />
              ))}
            </div>
          </ContentContainer>
        </section>
      )}

      {promotion && (
        <section>
          <ContentContainer className="pb-12 sm:pb-16">
            <div className="grid items-center gap-5 rounded-3xl bg-accent px-6 py-7 text-brand-deep sm:grid-cols-[1fr_auto] sm:px-9">
              <div>
                <p className="text-sm font-semibold">{promotion.offer}</p>
                <h2 className="mt-1 text-2xl font-medium">{promotion.title}</h2>
                <p className="mt-1 text-sm">{promotion.description}</p>
              </div>
              <Button href={AppRoutes.promotions} className="w-fit gap-2">
                ดูโปรโมชั่น <Icon name="arrow" />
              </Button>
            </div>
          </ContentContainer>
        </section>
      )}
    </>
  );
}
