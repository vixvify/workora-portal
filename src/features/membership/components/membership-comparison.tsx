import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import type { Branch } from "@/features/branches/branch";
import { EnrollmentForm } from "./enrollment-form";
import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { Icon } from "@/shared/components/ui/icon";
import { formatNumber } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import type { MembershipPlan } from "../membership";

type MembershipComparisonProps = {
  branches: readonly Pick<Branch, "id" | "name">[];
  signedIn: boolean;
  active: boolean;
  plans: readonly MembershipPlan[];
};

export function MembershipComparison({
  plans,
  signedIn,
  active,
  branches,
}: MembershipComparisonProps) {
  if (plans.length === 0) {
    return (
      <EmptyState
        title="ยังไม่มีแพ็กเกจสมาชิกในขณะนี้"
        description="สามารถจองพื้นที่แบบรายชั่วโมงหรือติดต่อทีมงานเพื่อสอบถามแพ็กเกจองค์กร"
        action={
          <Button href={AppRoutes.spaces} variant="outline" size="small">
            สำรวจพื้นที่ทำงาน
          </Button>
        }
      />
    );
  }

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))]">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className="surface-panel flex min-w-0 flex-col wrap-anywhere p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold text-ink">{plan.name}</h2>
              <span
                className={`feature-icon ${plan.deskDays === null ? "bg-accent" : ""}`}
              >
                <Icon
                  name={
                    plan.deskDays === null
                      ? "layers"
                      : plan.allBranches
                        ? "grid"
                        : "location"
                  }
                />
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {plan.description}
            </p>
            <p className="mt-5 text-sm text-muted">
              <strong className="text-4xl font-semibold text-brand">
                ฿{formatNumber(plan.monthlyPrice)}
              </strong>{" "}
              / เดือน
            </p>
            <ul className="my-5 grid gap-2.5 border-t border-line pt-5 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Icon
                  name="check"
                  className="shrink-0 rounded-full bg-accent/60 p-1 text-[1.45rem] text-brand"
                />
                {plan.deskDays === null
                  ? "ใช้โต๊ะทำงานได้ไม่จำกัดวัน"
                  : `ใช้โต๊ะทำงาน ${plan.deskDays} วัน/เดือน`}
              </li>
              {plan.meetingHours > 0 && (
                <li className="flex items-center gap-2">
                  <Icon
                    name="check"
                    className="shrink-0 rounded-full bg-accent/60 p-1 text-[1.45rem] text-brand"
                  />
                  ห้องประชุม {plan.meetingHours} ชม./เดือน
                </li>
              )}
              <li className="flex items-center gap-2">
                <Icon
                  name="check"
                  className="shrink-0 rounded-full bg-accent/60 p-1 text-[1.45rem] text-brand"
                />
                {plan.allBranches ? "ใช้ได้ทุกสาขา" : "ใช้ได้ที่สาขาที่เลือก"}
              </li>
            </ul>
            {!active &&
              (signedIn ? (
                <EnrollmentForm plan={plan} branches={branches} />
              ) : (
                <Button
                  href={AppRoutes.loginFor(AppRoutes.membership)}
                  className="mt-auto"
                >
                  เข้าสู่ระบบเพื่อสมัคร
                </Button>
              ))}
          </article>
        ))}
      </div>
      <p className="mt-5 rounded-2xl bg-wash p-5 text-sm leading-relaxed text-muted">
        สิทธิ์เริ่มวันที่สมัคร มีอายุ 1 เดือนตามเวลาไทย ไม่ต่ออายุอัตโนมัติ
        จองโต๊ะหลายช่วงในวันเดียวกันนับเป็น 1 วัน ใช้สิทธิ์ได้ครั้งละ 1 โต๊ะ
        ห้องประชุมคิดเฉพาะชั่วโมงที่เกินสิทธิ์ ห้องส่วนตัวคิดราคาปกติ
      </p>
      {plans.length > 1 && (
        <section
          className="surface-panel mt-8 hidden overflow-hidden sm:block"
          aria-labelledby="membership-table-heading"
        >
          <h2
            id="membership-table-heading"
            className="border-b border-line px-5 py-4 text-lg font-bold text-ink"
          >
            เปรียบเทียบสิทธิ์สมาชิก
          </h2>
          <TableContainer
            role="region"
            aria-labelledby="membership-table-heading"
            tabIndex={0}
            className="overflow-x-auto"
          >
            <Table className="w-full min-w-[34rem] text-left text-sm">
              <TableHead className="bg-wash text-muted">
                <TableRow>
                  <TableCell scope="col" className="p-4 font-semibold">
                    สิทธิ์สมาชิก
                  </TableCell>
                  {plans.map((plan) => (
                    <TableCell
                      key={plan.id}
                      scope="col"
                      className="p-4 font-semibold text-ink"
                    >
                      {plan.name}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody className="divide-y divide-line">
                <TableRow>
                  <TableCell
                    component="th"
                    scope="row"
                    className="p-4 font-medium text-ink"
                  >
                    โต๊ะทำงาน
                  </TableCell>
                  {plans.map((plan) => (
                    <TableCell key={plan.id} className="p-4 text-muted">
                      {plan.deskDays === null
                        ? "ไม่จำกัด"
                        : `${plan.deskDays} วัน/เดือน`}
                    </TableCell>
                  ))}
                </TableRow>
                <TableRow>
                  <TableCell
                    component="th"
                    scope="row"
                    className="p-4 font-medium text-ink"
                  >
                    ห้องประชุม
                  </TableCell>
                  {plans.map((plan) => (
                    <TableCell key={plan.id} className="p-4 text-muted">
                      {plan.meetingHours} ชม./เดือน
                    </TableCell>
                  ))}
                </TableRow>
                <TableRow>
                  <TableCell
                    component="th"
                    scope="row"
                    className="p-4 font-medium text-ink"
                  >
                    สาขาที่ใช้ได้
                  </TableCell>
                  {plans.map((plan) => (
                    <TableCell key={plan.id} className="p-4 text-muted">
                      {plan.allBranches ? "ทุกสาขา" : "สาขาที่เลือก"}
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </section>
      )}
    </>
  );
}
