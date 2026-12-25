import Image from "next/image";
import Link from "next/link";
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
        <ContentContainer className="pt-7 sm:pt-10 lg:pt-12">
          <div className="grid items-stretch gap-5 md:grid-cols-[0.88fr_1.12fr] md:gap-0">
            <div className="flex flex-col items-start justify-center py-3 md:pr-7 lg:pr-12">
              <p className="mb-5 flex items-center gap-2.5 text-sm font-medium text-brand lg:mb-7">
                <span aria-hidden="true" className="h-2 w-6 bg-accent" />
                Co-working space ในกรุงเทพฯ
              </p>
              <h1
                id="home-title"
                className="text-[clamp(2.7rem,4.65vw,4.4rem)] leading-[1.16] font-medium tracking-[-0.04em] text-brand"
              >
                จองพื้นที่ทำงาน
                <br className="hidden min-[365px]:block" />
                ตามสไตล์ของคุณ
              </h1>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-muted lg:mt-6">
                เลือกโต๊ะทำงาน ห้องประชุม หรือห้องส่วนตัว
                แล้วจองตามเวลาที่คุณต้องการ
              </p>
              <a
                href="#find-a-space"
                className="editorial-link mt-4 text-brand hover:text-muted lg:mt-6"
              >
                เช็กพื้นที่ว่าง <Icon name="arrow" className="rotate-90" />
              </a>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden bg-wash md:aspect-auto md:min-h-93 lg:min-h-112">
              <Image
                src="/images/workora/hero-editorial.webp"
                alt="คนทำงานและพูดคุยในโคเวิร์กกิ้งสเปซริมหน้าต่าง"
                fill
                preload
                sizes="(min-width: 768px) 56vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div
            id="find-a-space"
            className="mt-5 scroll-mt-20 border-t-2 border-brand bg-wash sm:mt-7"
          >
            <h2 className="sr-only">ค้นหาพื้นที่ว่าง</h2>
            <SpaceSearchForm branches={branches} today={today} compact />
          </div>
        </ContentContainer>
      </section>

      <section>
        <ContentContainer className="pt-12 pb-12 sm:pt-16 sm:pb-16">
          <SectionHeading
            title="เลือกประเภทพื้นที่"
            link={{ href: AppRoutes.spaces, label: "ดูพื้นที่ทั้งหมด" }}
          />
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-5">
            {spaceCategories.map(({ type, image }) => (
              <Link
                key={type}
                href={AppRoutes.spacesByType(type)}
                className="group grid grid-cols-[5.5rem_1fr] items-center gap-3 border-y border-line text-brand outline-offset-4 hover:bg-wash sm:block sm:border-t-0"
              >
                <div className="relative aspect-[5/4] overflow-hidden bg-wash sm:aspect-[16/9]">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 33vw, 88px"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 py-3 pr-3 sm:py-4">
                  <span className="text-lg font-medium sm:text-xl">
                    {spaceTypes[type].label}
                  </span>
                  <Icon name="arrow" className="text-lg" />
                </div>
              </Link>
            ))}
          </div>
        </ContentContainer>
      </section>

      {spaces.length > 0 && (
        <section className="border-y border-line bg-wash">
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
            <div className="grid items-center gap-5 bg-accent px-6 py-7 text-brand sm:grid-cols-[1fr_auto] sm:px-9">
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
