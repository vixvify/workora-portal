import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { branchService, isDemoMode, spaceService } from "@/container";
import { AvailabilityTable } from "@/features/spaces/components/availability-table";
import { SpaceDetails } from "@/features/spaces/components/space-details";
import { spaceTypes } from "@/features/spaces/space";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { bangkokToday } from "@/shared/lib/format";
import { firstSearchParam } from "@/shared/lib/validation";
import { AppRoutes } from "@/shared/routes/routes";

export const metadata: Metadata = { title: "รายละเอียดพื้นที่" };

type SpaceDetailsPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ date?: string | string[] }>;
};

export default async function SpaceDetailsPage({
  params,
  searchParams,
}: SpaceDetailsPageProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const space = await spaceService.getSpaceById(id);
  if (!space) notFound();

  const today = bangkokToday();
  const requestedDate = firstSearchParam(query.date);
  const [branch, { date, slots }] = await Promise.all([
    branchService.getBranchById(space.branchId),
    spaceService.getAvailability(space.id, requestedDate, today),
  ]);

  return (
    <>
      <PageHeading
        title={space.name}
        description={spaceTypes[space.type].label}
        parent={{ href: AppRoutes.spaces, label: "พื้นที่ทำงาน" }}
      />
      <ContentContainer className="grid items-start gap-6 py-8 lg:grid-cols-[1.5fr_1fr]">
        <SpaceDetails space={space} branch={branch} />
        <AvailabilityTable
          key={date}
          date={date}
          slots={slots}
          today={today}
          action={AppRoutes.space(space.id)}
          demo={isDemoMode}
        />
      </ContentContainer>
    </>
  );
}
