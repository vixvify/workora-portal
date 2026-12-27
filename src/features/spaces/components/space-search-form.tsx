"use client";

import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { useFilterSubmit } from "@/shared/hooks/use-filter-submit";
import { SpaceFilterSchema } from "../space.schema";
import type { Branch } from "@/features/branches/branch";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Input, Select } from "@/shared/components/ui/input";
import { formatHour } from "@/shared/lib/format";
import { SearchDate } from "./search-date";
import { AppRoutes } from "@/shared/routes/routes";
import type { ReactNode } from "react";
import { spaceTypes, type SpaceFilters } from "../space";

function SearchField({
  icon,
  children,
}: {
  icon: "location" | "grid" | "calendar" | "people";
  children: ReactNode;
}) {
  return (
    <div className="search-field">
      <span className="search-symbol">
        <Icon name={icon} />
      </span>
      {children}
    </div>
  );
}

export function SpaceSearchForm({
  filters = {},
  branches,
  today,
  compact = false,
}: Readonly<{
  filters?: SpaceFilters;
  branches: readonly Branch[];
  today: string;
  compact?: boolean;
}>) {
  const { submit, pending } = useFilterSubmit(AppRoutes.spaces);
  const schema = SpaceFilterSchema(today);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      branch: filters.branch ?? "",
      type: filters.type ?? "",
      date: filters.date ?? "",
      people: filters.people?.toString() ?? "",
      ...(!compact && {
        time: filters.time?.toString() ?? "",
        maxPrice: filters.maxPrice?.toString() ?? "",
      }),
    },
  });
  const date = useWatch({ control, name: "date" });
  const hours = Array.from(
    new Set(
      branches.flatMap((branch) =>
        Array.from(
          { length: branch.closeHour - branch.openHour },
          (_, index) => branch.openHour + index,
        ),
      ),
    ),
  ).sort((left, right) => left - right);

  if (filters.time !== undefined && !hours.includes(filters.time)) {
    hours.push(filters.time);
    hours.sort((left, right) => left - right);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      aria-label="ค้นหาพื้นที่ทำงาน"
      className={`space-filters ${
        compact ? "quick-search" : "surface-panel p-5 sm:p-6"
      }`}
    >
      <div
        className={`grid ${compact ? "quick-fields" : "items-start gap-4 sm:grid-cols-2 lg:grid-cols-3"}`}
      >
        <SearchField icon="location">
          <Select
            label="สาขา"
            {...register("branch")}
            error={errors.branch?.message}
          >
            <option value="">ทุกสาขา</option>
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </Select>
        </SearchField>
        <SearchField icon="grid">
          <Select
            label="ประเภทพื้นที่"
            {...register("type")}
            error={errors.type?.message}
          >
            <option value="">ทุกประเภท</option>
            {Object.entries(spaceTypes).map(([value, type]) => (
              <option key={value} value={value}>
                {type.label}
              </option>
            ))}
          </Select>
        </SearchField>
        <SearchField icon="calendar">
          <SearchDate
            min={today}
            registration={register("date")}
            date={date}
            error={errors.date?.message}
          />
        </SearchField>
        {!compact && (
          <Select
            label="เวลาเริ่ม"
            {...register("time")}
            error={errors.time?.message}
          >
            <option value="">ทุกช่วงเวลา</option>
            {hours.map((hour) => (
              <option key={hour} value={hour}>
                {formatHour(hour)} น.
              </option>
            ))}
          </Select>
        )}
        <SearchField icon="people">
          <Input
            label="จำนวนคน"
            type="number"
            {...register("people")}
            error={errors.people?.message}
            min="1"
            max="1000"
            placeholder="ระบุจำนวนคน"
          />
        </SearchField>
        {!compact && (
          <Input
            label="ราคาสูงสุด (บาท/ชม.)"
            type="number"
            {...register("maxPrice")}
            error={errors.maxPrice?.message}
            min="0"
            max="1000000"
            placeholder="กรอกราคาสูงสุด"
          />
        )}
        {compact && (
          <Button
            type="submit"
            disabled={pending}
            className="col-span-2 h-12 gap-2 text-base lg:col-span-1 lg:h-14 lg:px-7"
          >
            <Icon name="search" className="text-xl" /> ค้นหาพื้นที่
          </Button>
        )}
      </div>
      {!compact && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <Button type="submit" disabled={pending} className="gap-2">
            <Icon name="search" className="text-xl" /> ค้นหาพื้นที่
          </Button>
          <Button href={AppRoutes.spaces} variant="ghost" size="small">
            ล้างตัวกรอง
          </Button>
        </div>
      )}
    </form>
  );
}
