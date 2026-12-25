"use client";

import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";

type ErrorPageProps = {
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <ContentContainer
      contentWidth="narrow"
      className="border-t-2 border-brand py-12 sm:py-16"
    >
      <h1 className="text-3xl font-medium text-brand sm:text-4xl">
        โหลดข้อมูลไม่สำเร็จ
      </h1>
      <p className="mt-3 text-muted">กรุณาลองอีกครั้งภายหลัง</p>
      <Button type="button" onClick={reset} className="mt-6">
        ลองอีกครั้ง
      </Button>
    </ContentContainer>
  );
}
