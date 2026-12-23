import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { connection } from "next/server";
import { isDemoMode, membershipService } from "@/container";
import { MembershipComparison } from "@/features/membership/components/membership-comparison";
import { PageHeading } from "@/shared/components/ui/page-heading";

export const metadata: Metadata = { title: "สมาชิก" };

export default async function MembershipPage() {
  await connection();
  const plans = await membershipService.getPlans();

  return (
    <>
      <PageHeading
        title="แพ็กเกจสมาชิก"
        description="เปรียบเทียบวันใช้งาน ชั่วโมงห้องประชุม และสาขาที่ใช้ได้"
      />
      <ContentContainer className="py-8 sm:py-10">
        {isDemoMode && (
          <p className="mb-4 text-sm text-muted">แพ็กเกจและราคาตัวอย่าง</p>
        )}
        <MembershipComparison plans={plans} />
      </ContentContainer>
    </>
  );
}
