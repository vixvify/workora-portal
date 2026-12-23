import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { connection } from "next/server";
import { isDemoMode, promotionService } from "@/container";
import { PromotionCard } from "@/features/promotions/components/promotion-card";
import { PageHeading } from "@/shared/components/ui/page-heading";

export const metadata: Metadata = { title: "โปรโมชั่น" };

export default async function PromotionsPage() {
  await connection();
  const promotions = await promotionService.getPromotions();

  return (
    <>
      <PageHeading
        title="โปรโมชั่น"
        description="ดูส่วนลดสำหรับโต๊ะทำงานและห้องประชุม พร้อมเงื่อนไขการใช้สิทธิ์"
      />
      <ContentContainer className="py-8 sm:py-10">
        {isDemoMode && (
          <p className="mb-4 text-sm text-muted">รายการโปรโมชั่นตัวอย่าง</p>
        )}
        {promotions.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {promotions.map((promotion) => (
              <PromotionCard key={promotion.id} promotion={promotion} />
            ))}
          </div>
        ) : (
          <p className="surface-panel p-6 text-muted">
            ยังไม่มีโปรโมชั่นในขณะนี้
          </p>
        )}
      </ContentContainer>
    </>
  );
}
