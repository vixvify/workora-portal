import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { branchService, spaceService } from "@/container";
import { SpaceList } from "@/features/spaces/components/space-list";
import { SpaceSearchForm } from "@/features/spaces/components/space-search-form";
import { SearchSpaceQuerySchema } from "@/features/spaces/space.schema";
import type { SearchParams } from "@/shared/types/search-params";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { bangkokToday } from "@/shared/lib/format";

export const metadata: Metadata = { title: "สำรวจพื้นที่ทำงาน" };

export default async function SpacesPage({
  searchParams,
}: Readonly<{ searchParams: Promise<SearchParams> }>) {
  const query = SearchSpaceQuerySchema.parse(await searchParams);
  const today = bangkokToday();
  const [branches, { filters, spaces }] = await Promise.all([
    branchService.getBranches(),
    spaceService.searchSpaces(query, today),
  ]);

  return (
    <>
      <PageHeading
        title="สำรวจพื้นที่ทำงาน"
        description="หาโต๊ะหรือห้องที่เหมาะกับเวลา งบประมาณ และจำนวนคนของคุณ"
      />
      <ContentContainer className="py-8 sm:py-10">
        <SpaceSearchForm
          key={JSON.stringify(filters)}
          branches={branches}
          filters={filters}
          today={today}
        />
        <SpaceList
          spaces={spaces}
          branches={branches}
          date={filters.date}
          durationHours={filters.durationHours}
          today={today}
        />
      </ContentContainer>
    </>
  );
}
