import { EmptyState } from "@/shared/components/ui/empty-state";
import { Disclosure } from "@/shared/components/ui/disclosure";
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
    <div className="grid gap-3">
      {questions.map(({ id, question, answer }) => (
        <Disclosure key={id} title={question}>
          {answer}
        </Disclosure>
      ))}
    </div>
  );
}
