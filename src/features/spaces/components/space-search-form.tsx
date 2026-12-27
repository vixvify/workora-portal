import type { Branch } from "@/features/branches/branch";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Input, Select } from "@/shared/components/ui/input";
import { formatHour } from "@/shared/lib/format";
import { SearchDate } from "./search-date";
import { AppRoutes } from "@/shared/routes/routes";
import type { ReactNode } from "react";
import { spaceTypes, type SpaceFilters } from "../space";

function SearchField({ icon, children }: {
  icon: "location" | "grid" | "calendar" | "people";
  children: ReactNode;
}) {
  return (
    <div className="search-field">
      <span className="search-symbol"><Icon name={icon} /></span>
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
      action={AppRoutes.spaces}
      aria-label="ค้นหาพื้นที่ทำงาน"
      className={`space-filters ${
        compact
          ? "quick-search"
          : "surface-panel p-5 sm:p-6"
      }`}
    >
      <div
        className={`grid ${compact ? "quick-fields" : "items-end gap-4 sm:grid-cols-2 lg:grid-cols-3"}`}
      >
        <SearchField icon="location">
          <Select label="สาขา" name="branch" defaultValue={filters.branch ?? ""}>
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
          name="type"
          defaultValue={filters.type ?? ""}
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
          <SearchDate min={today} initial={filters.date} />
        </SearchField>
        {!compact && (
          <Select
            label="เวลาเริ่ม"
            name="time"
            defaultValue={filters.time ?? ""}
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
          name="people"
          min="1"
          max="1000"
          placeholder="ระบุจำนวนคน"
          defaultValue={filters.people}
        />
        </SearchField>
        {!compact && (
          <Input
            label="ราคาสูงสุด (บาท/ชม.)"
            type="number"
            name="maxPrice"
            min="0"
            max="1000000"
            placeholder="กรอกราคาสูงสุด"
            defaultValue={filters.maxPrice}
          />
        )}
        {compact && (
          <Button type="submit" className="col-span-2 h-12 gap-2 text-base lg:col-span-1 lg:h-14 lg:px-7">
            <Icon name="search" className="text-xl" /> ค้นหาพื้นที่
          </Button>
        )}
      </div>
      {!compact && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <Button type="submit" className="gap-2">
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
