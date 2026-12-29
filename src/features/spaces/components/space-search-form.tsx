"use client";

import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useFilterSubmit } from "@/shared/hooks/use-filter-submit";
import { SpaceFilterSchema } from "../space.schema";
import type { Branch } from "@/features/branches/branch";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import MenuItem from "@mui/material/MenuItem";
import { Select } from "@/shared/components/ui/select";
import { Input } from "@/shared/components/ui/input";
import { formatHour } from "@/shared/lib/format";
import { Picker } from "@/shared/components/ui/picker";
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
        durationHours: filters.durationHours?.toString() ?? "",
        time: filters.time?.toString() ?? "",
        maxPrice: filters.maxPrice?.toString() ?? "",
      }),
    },
  });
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

  const longestDay = Math.max(
    1,
    filters.durationHours ?? 1,
    ...branches.map((branch) => branch.closeHour - branch.openHour),
  );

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
        className={`grid ${compact ? "quick-fields" : "items-start gap-4 sm:grid-cols-2 lg:grid-cols-4"}`}
      >
        <SearchField icon="location">
          <Select label="สาขา" name="branch" control={control}>
            <MenuItem value="">ทุกสาขา</MenuItem>
            {branches.map((branch) => (
              <MenuItem key={branch.id} value={branch.id}>
                {branch.name}
              </MenuItem>
            ))}
          </Select>
        </SearchField>
        <SearchField icon="grid">
          <Select label="ประเภทพื้นที่" name="type" control={control}>
            <MenuItem value="">ทุกประเภท</MenuItem>
            {Object.entries(spaceTypes).map(([value, type]) => (
              <MenuItem key={value} value={value}>
                {type.label}
              </MenuItem>
            ))}
          </Select>
        </SearchField>
        <SearchField icon="calendar">
          <Picker
            control={control}
            name="date"
            label="วันที่เข้าใช้งาน"
            min={today}
          />
        </SearchField>
        {!compact && (
          <Select label="เวลาเริ่ม" name="time" control={control}>
            <MenuItem value="">ทุกช่วงเวลา</MenuItem>
            {hours.map((hour) => (
              <MenuItem key={hour} value={String(hour)}>
                {formatHour(hour)} น.
              </MenuItem>
            ))}
          </Select>
        )}
        {!compact && (
          <Select
            label="ระยะเวลาที่ต้องการ"
            name="durationHours"
            control={control}
          >
            <MenuItem value="">ไม่ระบุ</MenuItem>
            {Array.from({ length: longestDay }, (_, i) => i + 1).map(
              (hours) => (
                <MenuItem key={hours} value={String(hours)}>
                  {hours} ชั่วโมง
                </MenuItem>
              ),
            )}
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
          <p className="text-sm text-muted sm:ml-auto">
            ถ้าเลือกเวลาหรือระยะเวลาโดยไม่ระบุวัน ระบบจะค้นหาสำหรับวันนี้
          </p>
        </div>
      )}
    </form>
  );
}
