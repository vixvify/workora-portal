"use client";

import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";

export default function AdminError({ reset }: Readonly<{ reset: () => void }>) {
  return <EmptyState title="โหลดข้อมูลหลังบ้านไม่สำเร็จ"
    action={<Button onClick={reset} type="button">ลองอีกครั้ง</Button>} />;
}
