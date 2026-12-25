import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { Icon } from "@/shared/components/ui/icon";
import { formatNumber } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import type { MembershipPlan } from "../membership";

type MembershipComparisonProps = {
  plans: readonly MembershipPlan[];
};

export function MembershipComparison({ plans }: MembershipComparisonProps) {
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
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className="surface-panel flex flex-col border-t-4 border-t-brand p-6"
          >
            <h2 className="text-2xl font-medium text-brand">{plan.name}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {plan.description}
            </p>
            <p className="mt-5 text-sm text-muted">
              <strong className="text-4xl font-medium text-brand">
                ฿{formatNumber(plan.monthlyPrice)}
              </strong>{" "}
              / เดือน
            </p>
            <ul className="my-5 grid gap-2.5 border-t border-line pt-5 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Icon name="check" className="shrink-0 text-brand" />
                {plan.deskDays === null
                  ? "ใช้โต๊ะทำงานได้ไม่จำกัดวัน"
                  : `ใช้โต๊ะทำงาน ${plan.deskDays} วัน/เดือน`}
              </li>
              {plan.meetingHours > 0 && (
                <li className="flex items-center gap-2">
                  <Icon name="check" className="shrink-0 text-brand" />
                  ห้องประชุม {plan.meetingHours} ชม./เดือน
                </li>
              )}
              <li className="flex items-center gap-2">
                <Icon name="check" className="shrink-0 text-brand" />
                {plan.allBranches ? "ใช้ได้ทุกสาขา" : "ใช้ได้ที่สาขาที่เลือก"}
              </li>
            </ul>
            <Button
              href={AppRoutes.contact}
              variant="outline"
              size="small"
              className="mt-auto self-start"
            >
              สอบถามแพ็กเกจ {plan.name}
            </Button>
          </article>
        ))}
      </div>
      <section
        className="surface-panel mt-8 overflow-hidden"
        aria-labelledby="membership-table-heading"
      >
        <h2
          id="membership-table-heading"
          className="border-b border-line px-5 py-4 text-lg font-bold text-ink"
        >
          เปรียบเทียบสิทธิ์สมาชิก
        </h2>
        <div
          role="region"
          aria-labelledby="membership-table-heading"
          tabIndex={0}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-wash text-muted">
              <tr>
                <th scope="col" className="p-4 font-semibold">
                  สิทธิ์สมาชิก
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan.id}
                    scope="col"
                    className="p-4 font-semibold text-ink"
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <th scope="row" className="p-4 font-medium text-ink">
                  โต๊ะทำงาน
                </th>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-4 text-muted">
                    {plan.deskDays === null
                      ? "ไม่จำกัด"
                      : `${plan.deskDays} วัน/เดือน`}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-4 font-medium text-ink">
                  ห้องประชุม
                </th>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-4 text-muted">
                    {plan.meetingHours} ชม./เดือน
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-4 font-medium text-ink">
                  สาขาที่ใช้ได้
                </th>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-4 text-muted">
                    {plan.allBranches ? "ทุกสาขา" : "สาขาที่เลือก"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
