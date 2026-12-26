"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import type { Branch } from "@/features/branches/branch";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import { Select } from "@/shared/components/ui/input";
import { formatNumber } from "@/shared/lib/format";
import type { MembershipPlan } from "../membership";
import { enrollAction } from "../server/membership.actions";

type EnrollmentProps = {
  plan: MembershipPlan;
  branches: readonly Pick<Branch, "id" | "name">[];
};

export function EnrollmentForm({ plan, branches }: EnrollmentProps) {
  const [branchId, setBranchId] = useState("");
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const branch = branches.find((item) => item.id === branchId);

  function enroll() {
    start(async () => {
      const result = await enrollAction({ plan, branchId: branch?.id ?? null });
      setOpen(false);
      if (result.message) toast.error(result.message);
      else toast.success("สมัครสมาชิกเรียบร้อยแล้ว");
    });
  }

  return (
    <div className="mt-auto grid gap-3">
      {!plan.allBranches && (
        <Select label="สาขาที่ต้องการใช้สิทธิ์" value={branchId}
          onChange={(event) => setBranchId(event.target.value)} disabled={pending || !branches.length}>
          <option value="">{branches.length ? "เลือกสาขา" : "ยังไม่มีสาขาที่เปิดให้บริการ"}</option>
          {branches.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </Select>
      )}
      <Button disabled={pending || (!plan.allBranches && !branch)} onClick={() => setOpen(true)}>
        สมัคร {plan.name}
      </Button>
      <ConfirmModal open={open} busy={pending} title="ยืนยันการสมัครสมาชิก"
        description={<div className="grid gap-3">
          <p className="font-semibold text-ink">{plan.name} · {branch?.name ?? "ทุกสาขา"}</p>
          <p>ใช้สิทธิ์ได้ทันที 1 เดือน ไม่มีการต่ออายุอัตโนมัติ</p>
          <p className="rounded-sm bg-wash p-3">ชำระเงินจำลอง ฿{formatNumber(plan.monthlyPrice)} ไม่มีการหักเงินจริง</p>
        </div>}
        confirmLabel="ยืนยันการสมัคร" onConfirm={enroll} onCancel={() => setOpen(false)} />
    </div>
  );
}
