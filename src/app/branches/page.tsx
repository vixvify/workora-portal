import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { connection } from "next/server";
import { branchService, isDemoMode } from "@/container";
import { BranchList } from "@/features/branches/components/branch-list";
import { PageHeading } from "@/shared/components/ui/page-heading";

export const metadata: Metadata = { title: "สาขา" };

export default async function BranchesPage() {
  await connection();
  const branches = await branchService.getBranches();

  return (
    <>
      <PageHeading
        title="สาขา Workora"
        description="ดูพื้นที่ทำงานในแต่ละย่าน การเดินทาง และเวลาเปิดให้บริการ"
      />
      <ContentContainer className="py-8 sm:py-10">
        <BranchList branches={branches} demo={isDemoMode} />
      </ContentContainer>
    </>
  );
}
