import { readAuthToken } from "@/features/auth/server/auth-session";
import { MembershipSummary } from "@/features/membership/components/membership-summary";
import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { connection } from "next/server";
import { branchService, membershipService } from "@/container";
import { MembershipComparison } from "@/features/membership/components/membership-comparison";
import { PageHeading } from "@/shared/components/ui/page-heading";

export const metadata: Metadata = { title: "สมาชิก" };

export default async function MembershipPage() {
  await connection();
  const token = await readAuthToken();
  const [plans, account] = await Promise.all([
    membershipService.getPlans(),
    token ? membershipService.getAccount(token) : undefined,
  ]);
  const branches = account && !account.current && plans.some((plan) => !plan.allBranches)
    ? await branchService.getBranches() : [];

  return (
    <>
      <PageHeading
        title="แพ็กเกจสมาชิก"
        description="เปรียบเทียบวันใช้งาน ชั่วโมงห้องประชุม และสาขาที่ใช้ได้"
      />
      <ContentContainer className="py-8 sm:py-10">
        {account && <MembershipSummary account={account} />}
        <MembershipComparison plans={plans} signedIn={Boolean(account)} active={Boolean(account?.current)}
          branches={branches.map(({ id, name }) => ({ id, name }))} />
      </ContentContainer>
    </>
  );
}
