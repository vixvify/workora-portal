"use client";
import { unstable_rethrow } from "next/navigation";
import { ADMIN_MESSAGES } from "../admin.constants";

import { useState, useTransition } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import { formatNumber } from "@/shared/lib/format";
import {
  buildPublication,
  ContentFormSchema,
  type ContentSection,
  type PortalContent,
} from "../content.schema";
import { publishContent } from "../server/content.actions";
import { ContentFields } from "./content-fields";

const labels = {
  plans: "แพ็กเกจสมาชิก",
  promotions: "โปรโมชั่น",
  faq: "คำถามที่พบบ่อย",
  contact: "ข้อมูลติดต่อ",
} as const;

export function ContentEditor({ initial }: { initial: PortalContent }) {
  const [content, setContent] = useState(initial);
  const [section, setSection] = useState<ContentSection>("plans");
  const [id, setId] = useState<string>();
  const [remove, setRemove] = useState(false);
  const [pending, start] = useTransition();
  const items = section === "contact" ? [] : content[section];
  const label = labels[section];

  function publish(next: PortalContent) {
    start(async () => {
      try {
        const result = await publishContent(next);
        if (!result.content) {
          toast.error(result.message);
          return;
        }
        setContent(result.content);
        setId(undefined);
        toast.success(ADMIN_MESSAGES.publishSuccess);
      } catch (error) {
        unstable_rethrow(error);
        toast.error(ADMIN_MESSAGES.publishFailed);
      } finally {
        setRemove(false);
      }
    });
  }

  function unpublish() {
    publish({
      ...content,
      [section]:
        section === "contact" ? null : items.filter((item) => item.id !== id),
    });
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-5">
      <h1 className="border-b border-line pb-4 text-3xl font-medium text-brand">
        เนื้อหาเว็บไซต์
      </h1>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(labels) as ContentSection[]).map((key) => (
          <Button
            key={key}
            variant={section === key ? "primary" : "outline"}
            size="small"
            disabled={pending}
            aria-pressed={section === key}
            onClick={() => {
              setSection(key);
              setId(undefined);
            }}
          >
            {labels[key]}
          </Button>
        ))}
      </div>
      {section !== "contact" && (
        <section
          aria-label={label}
          className="surface-panel divide-y divide-line"
        >
          {items.length === 0 && (
            <p className="p-4 text-sm text-muted">ยังไม่มี{label}ที่เผยแพร่</p>
          )}
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 p-4"
            >
              <p className="wrap-anywhere font-medium">
                {"name" in item
                  ? item.name +
                    " · ฿" +
                    formatNumber(item.monthlyPrice) +
                    "/เดือน"
                  : "title" in item
                    ? item.title
                    : item.question}
              </p>
              <Button
                size="small"
                variant="outline"
                disabled={pending}
                onClick={() => setId(item.id)}
              >
                แก้ไข
              </Button>
            </div>
          ))}
        </section>
      )}
      <ContentForm
        key={[section, id, content.revision].join("/")}
        content={content}
        section={section}
        id={id}
        pending={pending}
        publish={publish}
        onCancel={() => setId(undefined)}
        onRemove={() => setRemove(true)}
      />
      <ConfirmModal
        open={remove}
        busy={pending}
        title="นำออกจากเว็บไซต์"
        tone="danger"
        description={`ต้องการนำ${label}รายการนี้ออกจากเว็บไซต์ใช่ไหม`}
        confirmLabel="ยืนยันนำออก"
        onConfirm={unpublish}
        onCancel={() => setRemove(false)}
      />
    </div>
  );
}

type ContentFormProps = {
  content: PortalContent;
  section: ContentSection;
  id?: string;
  pending: boolean;
  publish: (next: PortalContent) => void;
  onCancel: () => void;
  onRemove: () => void;
};

function ContentForm({
  content,
  section,
  id,
  pending,
  publish,
  onCancel,
  onRemove,
}: ContentFormProps) {
  const label = labels[section];
  const form = useForm<
    z.input<typeof ContentFormSchema>,
    unknown,
    z.output<typeof ContentFormSchema>
  >({
    resolver: zodResolver(ContentFormSchema, {
      error: z.locales.th().localeError,
    }),
    mode: "onTouched",
    defaultValues: { section },
  });
  const submit = form.handleSubmit((input) =>
    publish(buildPublication(content, input, id)),
  );
  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={submit}
        className="admin-catalog-form surface-panel grid gap-5 p-5"
      >
        <div>
          <h2 className="text-xl font-medium text-brand">
            {section === "contact" ? label : (id ? "แก้ไข" : "เพิ่ม") + label}
          </h2>
          <p className="mt-1 text-sm text-muted">
            การเปลี่ยนแปลงจะแสดงบนเว็บไซต์ทันที
            {section === "plans" &&
              " สมาชิกเดิมยังใช้สิทธิ์ตามเงื่อนไขวันที่สมัคร"}
          </p>
        </div>
        <fieldset
          disabled={pending}
          className="grid min-w-0 items-start gap-4 sm:grid-cols-2"
        >
          <ContentFields content={content} section={section} id={id} />
        </fieldset>
        <div className="flex flex-wrap gap-2 border-t border-line pt-4">
          <Button type="submit" disabled={pending}>
            {pending ? "กำลังบันทึก…" : "บันทึกและเผยแพร่"}
          </Button>
          {id && (
            <Button variant="outline" disabled={pending} onClick={onCancel}>
              ยกเลิก
            </Button>
          )}
          {(id || (section === "contact" && content.contact)) && (
            <Button variant="danger" disabled={pending} onClick={onRemove}>
              นำออกจากเว็บไซต์
            </Button>
          )}
        </div>
      </form>
    </FormProvider>
  );
}
