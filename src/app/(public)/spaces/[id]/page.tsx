import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { branchService, spaceService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { BookingPanel } from "@/features/bookings/components/booking-panel";
import { AvailabilityTable } from "@/features/spaces/components/availability-table";
import { SpaceDetails } from "@/features/spaces/components/space-details";
import { spaceTypes } from "@/features/spaces/space";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { bangkokToday } from "@/shared/lib/format";
import { SpaceAvailabilityQuerySchema, SpaceIdSchema } from "@/features/spaces/space.schema";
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
  const [route, query] = await Promise.all([params, searchParams]);
  const id = SpaceIdSchema.safeParse(route.id).data;
  if (!id) notFound();

  const space = await spaceService.getSpaceById(id);
  if (!space) notFound();

  const today = bangkokToday();
  const { date: requestedDate } = SpaceAvailabilityQuerySchema.parse(query);
  const [branch, { date, slots }, token] = await Promise.all([
    branchService.getBranchById(space.branchId),
    spaceService.getAvailability(space.id, requestedDate, today),
    readAuthToken(),
  ]);
  const availableHours = slots
    .filter((slot) => slot.available)
    .map((slot) => slot.hour);

  return (
    <>
      <PageHeading
        title={space.name}
        description={spaceTypes[space.type].label}
        parent={{ href: AppRoutes.spaces, label: "พื้นที่ทำงาน" }}
      />
      <ContentContainer className="grid items-start gap-6 py-8 lg:grid-cols-[1.45fr_1fr]">
        <SpaceDetails space={space} branch={branch} />
        <div className="grid gap-5 lg:sticky lg:top-24">
          <BookingPanel
            key={date}
            spaceId={space.id}
            spaceName={space.name}
            hourlyPrice={space.hourlyPrice}
            date={date}
            today={today}
            hours={availableHours}
            signedIn={Boolean(token)}
          />
          <AvailabilityTable date={date} slots={slots} today={today} />
        </div>
      </ContentContainer>
    </>
  );
}
