import type { Metadata } from "next";
import { connection } from "next/server";
import { promotionService } from "@/container";
import { PromotionCard } from "@/features/promotions/components/promotion-card";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { AppRoutes } from "@/shared/routes/routes";

export const metadata: Metadata = { title: "โปรโมชั่น" };

export default async function PromotionsPage() {
  await connection();
  const promotions = await promotionService.getPromotions();

  return (
    <>
      <PageHeading
        title="โปรโมชั่น"
        description="สิทธิพิเศษและส่วนลดสำหรับโต๊ะทำงานและห้องประชุม พร้อมเงื่อนไขการใช้สิทธิ์"
      />
      <ContentContainer className="py-8 sm:py-10">
        {promotions.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {promotions.map((promotion) => (
              <PromotionCard key={promotion.id} promotion={promotion} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="ยังไม่มีโปรโมชั่นในขณะนี้"
            description="คุณยังสามารถเลือกจองโต๊ะทำงานและห้องประชุมได้ตามปกติ"
            action={
              <Button href={AppRoutes.spaces} variant="outline" size="small">
                สำรวจพื้นที่ทำงาน
              </Button>
            }
          />
        )}
      </ContentContainer>
    </>
  );
}
