import type { MembershipPlan } from "../membership.schema";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { formatNumber } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";

type MembershipComparisonProps = {
  plans: readonly MembershipPlan[];
};

export function MembershipComparison({ plans }: MembershipComparisonProps) {
  if (plans.length === 0)
    return (
      <p className="surface-panel p-6 text-muted">
        ยังไม่มีแพ็กเกจสมาชิกที่แสดงในขณะนี้
      </p>
    );

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.id} className="surface-panel flex flex-col p-6">
            <h2 className="text-2xl font-bold">{plan.name}</h2>
            <p className="mt-2 text-sm text-muted">{plan.description}</p>
            <p className="mt-6 text-sm text-muted">
              <strong className="text-3xl text-brand">
                ฿{formatNumber(plan.monthlyPrice)}
              </strong>{" "}
              / เดือน
            </p>
            <ul className="my-5 grid gap-2 border-t border-line pt-5 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Icon name="check" className="text-brand" />
                {plan.deskDays === null
                  ? "ใช้โต๊ะทำงานได้ไม่จำกัดวัน"
                  : `ใช้โต๊ะทำงาน ${plan.deskDays} วัน/เดือน`}
              </li>
              {plan.meetingHours > 0 && (
                <li className="flex items-center gap-2">
                  <Icon name="check" className="text-brand" />
                  ห้องประชุม {plan.meetingHours} ชม./เดือน
                </li>
              )}
              <li className="flex items-center gap-2">
                <Icon name="check" className="text-brand" />
                {plan.allBranches ? "ใช้ได้ทุกสาขา" : "ใช้ได้ที่สาขาที่เลือก"}
              </li>
            </ul>
            <Button
              href={AppRoutes.contact}
              variant="outline"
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
          className="border-b border-line px-5 py-4 text-xl font-bold"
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
            <thead className="bg-canvas">
              <tr>
                <th scope="col" className="p-4">
                  สิทธิ์สมาชิก
                </th>
                {plans.map((plan) => (
                  <th key={plan.id} scope="col" className="p-4">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <th scope="row" className="p-4">
                  โต๊ะทำงาน
                </th>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-4">
                    {plan.deskDays === null
                      ? "ไม่จำกัด"
                      : `${plan.deskDays} วัน/เดือน`}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-4">
                  ห้องประชุม
                </th>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-4">
                    {plan.meetingHours} ชม./เดือน
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-4">
                  สาขาที่ใช้ได้
                </th>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-4">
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
