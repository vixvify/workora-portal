import { EmptyState } from "@/shared/components/ui/empty-state";
import { Icon } from "@/shared/components/ui/icon";
import type { Faq } from "../faq.schema";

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
    <div className="grid gap-3">
      {questions.map(({ id, question, answer }) => (
        <details
          key={id}
          className="surface-panel group transition-colors open:border-brand/30"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold text-ink transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
            {question}
            <Icon
              name="plus"
              className="shrink-0 text-xl text-brand transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="border-t border-line/70 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-muted">
            {answer}
          </p>
        </details>
      ))}
    </div>
  );
}
