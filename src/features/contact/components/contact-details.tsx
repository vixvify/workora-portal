import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";
import type { ContactInfo } from "../contact.schema";

type ContactDetailsProps = {
  contact: ContactInfo;
  demo: boolean;
};

export function ContactDetails({ contact, demo }: ContactDetailsProps) {
  return (
    <>
      {demo && (
        <p className="mb-4 text-sm text-muted">
          ข้อมูลติดต่อและที่อยู่ตัวอย่าง
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="surface-panel p-5 sm:p-7">
          <h2 className="text-xl font-bold text-brand">ช่องทางติดต่อ</h2>
          <dl className="mt-4 grid gap-4">
            <div>
              <dt className="text-sm text-muted">อีเมล</dt>
              <dd className="mt-1 wrap-anywhere font-semibold">
                {demo ? (
                  contact.email
                ) : (
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-brand hover:underline"
                  >
                    {contact.email}
                  </a>
                )}
              </dd>
            </div>
            {contact.phone && (
              <div>
                <dt className="text-sm text-muted">โทรศัพท์</dt>
                <dd className="mt-1 font-semibold">
                  {demo ? (
                    contact.phone
                  ) : (
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-brand hover:underline"
                    >
                      {contact.phone}
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
        </section>
        <section className="surface-panel p-5 sm:p-7">
          <h2 className="text-xl font-bold text-brand">ที่อยู่</h2>
          <address className="mt-4 grid gap-1 leading-relaxed not-italic">
            <span className="font-semibold">{contact.name}</span>
            <span className="whitespace-pre-line text-muted">
              {contact.address}
            </span>
          </address>
          <Button
            href={AppRoutes.branches}
            variant="outline"
            className="mt-5 gap-2"
          >
            <Icon name="location" /> ดูสาขาและเส้นทาง
          </Button>
        </section>
      </div>
    </>
  );
}
