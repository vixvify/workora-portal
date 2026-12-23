import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { branchService, isDemoMode, spaceService } from "@/container";
import { BranchDetails } from "@/features/branches/components/branch-details";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { bangkokToday } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";

export const metadata: Metadata = { title: "รายละเอียดสาขา" };

export default async function BranchDetailsPage({
  params,
}: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params;
  const branch = await branchService.getBranchById(id);
  if (!branch) notFound();

  const { spaces } = await spaceService.searchSpaces(
    { branch: id },
    bangkokToday(),
  );

  return (
    <>
      <PageHeading
        title={branch.name}
        description={branch.transit}
        parent={{ href: AppRoutes.branches, label: "สาขา" }}
      />
      <ContentContainer className="py-8 sm:py-10">
        <BranchDetails branch={branch} spaces={spaces} demo={isDemoMode} />
      </ContentContainer>
    </>
  );
}
