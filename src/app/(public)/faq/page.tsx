import { ContentContainer } from "@/shared/components/layout/content-container";
import type { Metadata } from "next";
import { connection } from "next/server";
import { faqService } from "@/container";
import { FaqList } from "@/features/faq/components/faq-list";
import { Button } from "@/shared/components/ui/button";
import { PageHeading } from "@/shared/components/ui/page-heading";
import { AppRoutes } from "@/shared/routes/routes";

export const metadata: Metadata = { title: "คำถามที่พบบ่อย" };

export default async function FaqPage() {
  await connection();
  const questions = await faqService.getQuestions();

  return (
    <>
      <PageHeading
        title="คำถามที่พบบ่อย"
        description="ข้อมูลการใช้พื้นที่ ห้องประชุม และแพ็กเกจสมาชิก"
      />
      <ContentContainer className="py-8 sm:py-10">
        <div className="grid">
          <FaqList questions={questions} />
          <Button href={AppRoutes.contact} className="mt-6 justify-self-start">
            ติดต่อสอบถามเพิ่มเติม
          </Button>
        </div>
      </ContentContainer>
    </>
  );
}
