import type { UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/shared/components/ui/input";
import { formatCalendarDate } from "@/shared/lib/format";

type SearchDateProps = {
  min: string;
  date: string;
  error?: string;
  registration: UseFormRegisterReturn<"date">;
};

export function SearchDate({
  min,
  date,
  error,
  registration,
}: SearchDateProps) {
  return (
    <div className="search-date">
      <Input
        {...registration}
        label="วันที่เข้าใช้งาน"
        type="date"
        min={min}
        error={error}
      />
      <span aria-hidden="true">
        {date ? formatCalendarDate(date) : "เลือกวันที่"}
      </span>
    </div>
  );
}
