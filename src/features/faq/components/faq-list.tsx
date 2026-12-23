import type { Faq } from "../faq.schema";
import { Icon } from "@/shared/components/ui/icon";

type FaqListProps = {
  questions: readonly Faq[];
};

export function FaqList({ questions }: FaqListProps) {
  if (questions.length === 0)
    return <p className="text-muted">ยังไม่มีคำถามที่แสดงในขณะนี้</p>;

  return (
    <div className="grid gap-3">
      {questions.map(({ id, question, answer }) => (
        <details key={id} className="surface-panel group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-brand [&::-webkit-details-marker]:hidden">
            {question}
            <Icon
              name="plus"
              className="shrink-0 text-xl transition-transform group-open:rotate-45"
            />
          </summary>
          <p className="px-5 pb-5 leading-relaxed text-muted">{answer}</p>
        </details>
      ))}
    </div>
  );
}
