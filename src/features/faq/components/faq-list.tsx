import { EmptyState } from "@/shared/components/ui/empty-state";
import { Icon } from "@/shared/components/ui/icon";
import type { Faq } from "../faq";

type FaqListProps = {
  questions: readonly Faq[];
};

export function FaqList({ questions }: FaqListProps) {
  if (questions.length === 0) {
    return (
      <EmptyState
        title="ยังไม่มีคำถามที่แสดงในขณะนี้"
        description="หากมีข้อสงสัยสามารถติดต่อทีมงาน Workora ได้โดยตรง"
      />
    );
  }

  return (
    <div className="divide-y divide-line border-y border-line">
      {questions.map(({ id, question, answer }) => (
        <details key={id} className="group open:bg-wash/60">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-3 py-4 text-lg font-medium text-brand sm:px-4 transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
            {question}
            <Icon
              name="plus"
              className="shrink-0 text-xl text-brand transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="px-3 pb-5 text-base sm:px-4 leading-relaxed text-muted">
            {answer}
          </p>
        </details>
      ))}
    </div>
  );
}
