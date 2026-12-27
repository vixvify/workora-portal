"use client";

import { useState } from "react";
import { Input } from "@/shared/components/ui/input";
import { formatCalendarDate } from "@/shared/lib/format";

export function SearchDate({ min, initial }: { min: string; initial?: string }) {
  const [date, setDate] = useState(initial ?? "");

  return (
    <div className="search-date">
      <Input name="date" label="วันที่เข้าใช้งาน" type="date" min={min} value={date}
        onChange={(event) => setDate(event.currentTarget.value)} />
      <span aria-hidden="true">{date ? formatCalendarDate(date) : "เลือกวันที่"}</span>
    </div>
  );
}
