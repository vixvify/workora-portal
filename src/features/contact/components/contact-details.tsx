import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";
import type { ContactInfo } from "../contact";

type ContactDetailsProps = {
  contact: ContactInfo;
};

export function ContactDetails({ contact }: ContactDetailsProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <section className="border-t-2 border-brand pt-5 pb-4">
        <h2 className="text-2xl font-medium text-brand">ช่องทางติดต่อ</h2>
        <dl className="mt-4 grid gap-4 border-t border-line pt-4">
          <div>
            <dt className="text-xs font-medium text-muted">อีเมล</dt>
            <dd className="mt-1 wrap-anywhere font-semibold">
              <a
                href={`mailto:${contact.email}`}
                className="text-brand hover:underline"
              >
                {contact.email}
              </a>
            </dd>
          </div>
          {contact.phone && (
            <div>
              <dt className="text-xs font-medium text-muted">โทรศัพท์</dt>
              <dd className="mt-1 font-semibold">
                <a
                  href={`tel:${contact.phone}`}
                  className="text-brand hover:underline"
                >
                  {contact.phone}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </section>
      <section className="border-t-2 border-brand pt-5 pb-4">
        <h2 className="text-2xl font-medium text-brand">ที่อยู่สำนักงาน</h2>
        <address className="mt-4 grid gap-1.5 border-t border-line pt-4 text-sm leading-relaxed not-italic">
          <span className="font-semibold text-ink">{contact.name}</span>
          <span className="whitespace-pre-line text-muted">
            {contact.address}
          </span>
        </address>
        <Button
          href={AppRoutes.branches}
          variant="outline"
          size="small"
          className="mt-5 gap-1.5"
        >
          <Icon name="location" /> ดูสาขาและเส้นทาง
        </Button>
      </section>
    </div>
  );
}
