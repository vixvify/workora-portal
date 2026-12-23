import type { Metadata } from "next";
import { connection } from "next/server";
import { contactService, isDemoMode } from "@/container";
import { ContactDetails } from "@/features/contact/components/contact-details";
import { ContentContainer } from "@/shared/components/layout/content-container";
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
        <ContactDetails contact={contact} demo={isDemoMode} />
      </ContentContainer>
    </>
  );
}
