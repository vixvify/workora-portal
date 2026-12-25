import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { branchService, spaceService } from "@/container";
import { BranchIdSchema } from "@/features/branches/branch.schema";
import { BranchDetails } from "@/features/branches/components/branch-details";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { bangkokToday } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";

export const metadata: Metadata = { title: "รายละเอียดสาขา" };

export default async function BranchDetailsPage({
  params,
}: Readonly<{ params: Promise<{ id: string }> }>) {
  const id = BranchIdSchema.safeParse((await params).id).data;
  if (!id) notFound();

  const branch = await branchService.getBranchById(id);
  if (!branch) notFound();

  const { spaces } = await spaceService.searchSpaces(
    { branch: branch.id },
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
        <BranchDetails branch={branch} spaces={spaces} />
      </ContentContainer>
    </>
  );
}
