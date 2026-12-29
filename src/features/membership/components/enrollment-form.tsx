"use client";
import { unstable_rethrow } from "next/navigation";
import { MEMBERSHIP_MESSAGES } from "../membership.constants";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { EnrollmentSchema } from "../membership.schema";
import { toast } from "sonner";
import type { Branch } from "@/features/branches/branch";
import { Button } from "@/shared/components/ui/button";
import { ConfirmModal } from "@/shared/components/ui/confirm-modal";
import MenuItem from "@mui/material/MenuItem";
import { Select } from "@/shared/components/ui/select";
import { formatNumber } from "@/shared/lib/format";
import type { MembershipPlan } from "../membership";
import { enrollAction } from "../server/membership.actions";

type EnrollmentProps = {
  plan: MembershipPlan;
  branches: readonly Pick<Branch, "id" | "name">[];
};

export function EnrollmentForm({ plan, branches }: EnrollmentProps) {
  const [open, setOpen] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { isSubmitting: pending },
  } = useForm({
    resolver: zodResolver(EnrollmentSchema),
    mode: "onTouched",
    defaultValues: { plan, branchId: plan.allBranches ? null : "" },
  });
  const branchId = useWatch({ control, name: "branchId" });
  const branch = branches.find((item) => item.id === branchId);

  const enroll = handleSubmit(async (input) => {
    try {
      const result = await enrollAction(input);
      setOpen(false);
      if (result.message) toast.error(result.message);
      else toast.success(MEMBERSHIP_MESSAGES.enrollSuccess);
    } catch (error) {
      unstable_rethrow(error);
      toast.error(MEMBERSHIP_MESSAGES.enrollFailed);
    }
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(() => setOpen(true))}
      className="mt-auto grid gap-3"
    >
      {!plan.allBranches && (
        <Select
          label="สาขาที่ต้องการใช้สิทธิ์"
          name="branchId"
          control={control}
          disabled={pending || !branches.length}
        >
          <MenuItem value="">
            {branches.length ? "เลือกสาขา" : "ยังไม่มีสาขาที่เปิดให้บริการ"}
          </MenuItem>
          {branches.map(({ id, name }) => (
            <MenuItem key={id} value={id}>
              {name}
            </MenuItem>
          ))}
        </Select>
      )}
      <Button
        disabled={pending || (!plan.allBranches && !branch)}
        type="submit"
      >
        สมัคร {plan.name}
      </Button>
      <ConfirmModal
        open={open}
        busy={pending}
        title="ยืนยันการสมัครสมาชิก"
        description={
          <div className="grid gap-3">
            <p className="font-semibold text-ink">
              {plan.name} · {branch?.name ?? "ทุกสาขา"}
            </p>
            <p>ใช้สิทธิ์ได้ทันที 1 เดือน ไม่มีการต่ออายุอัตโนมัติ</p>
            <p className="rounded-sm bg-wash p-3">
              ชำระเงินจำลอง ฿{formatNumber(plan.monthlyPrice)}{" "}
              ไม่มีการหักเงินจริง
            </p>
          </div>
        }
        confirmLabel="ยืนยันการสมัคร"
        onConfirm={enroll}
        onCancel={() => setOpen(false)}
      />
    </form>
  );
}
