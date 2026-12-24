import type { Metadata } from "next";
import { connection } from "next/server";
import { contactService } from "@/container";
import { ContactDetails } from "@/features/contact/components/contact-details";
import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";
import { AppRoutes } from "@/shared/routes/routes";
import { PageHeading } from "@/shared/components/ui/page-heading";

export const metadata: Metadata = { title: "ติดต่อเรา" };

export default async function ContactPage() {
  await connection();
  const contact = await contactService.getContactInfo();

  return (
    <>
      <PageHeading
        title="ติดต่อเรา"
        description="สอบถามเกี่ยวกับพื้นที่ สาขา แพ็กเกจสมาชิก หรือโปรโมชั่น"
      />
      <ContentContainer contentWidth="narrow" className="py-8 sm:py-10">
        {contact ? (
          <ContactDetails contact={contact} />
        ) : (
          <section className="surface-panel grid justify-items-start gap-3 p-5 sm:p-6">
            <h2 className="text-xl font-bold">ยังไม่มีข้อมูลติดต่อส่วนกลาง</h2>
            <p className="text-muted">ดูที่อยู่ เวลาเปิดทำการ และเส้นทางได้จากหน้าสาขา</p>
            <Button href={AppRoutes.branches} variant="outline">ดูสาขา</Button>
          </section>
        )}
      </ContentContainer>
    </>
  );
}
