import { Button } from "@/shared/components/ui/button";
import type { Branch } from "@/features/branches/branch";
import { AppRoutes } from "@/shared/routes/routes";
import { formatHour } from "@/shared/lib/format";
import { Icon } from "@/shared/components/ui/icon";
import { Input, Select } from "@/shared/components/ui/input";
import { spaceTypes } from "../space";
import type { SpaceFilters } from "../space";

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
      className="surface-panel p-4 sm:p-5"
    >
      <div
        className={`grid items-end gap-x-4 gap-y-3 sm:grid-cols-2 ${compact ? "xl:grid-cols-[repeat(4,minmax(0,1fr))_auto]" : "lg:grid-cols-3"}`}
      >
        <Select label="สาขา" name="branch" defaultValue={filters.branch ?? ""}>
          <option value="">ทุกสาขา</option>
          {branches.map((branch) => (
            <option key={branch.id} value={branch.id}>
              {branch.name}
            </option>
          ))}
        </Select>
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
        <Input
          label="วันที่"
          type="date"
          name="date"
          min={today}
          defaultValue={filters.date}
        />
        {!compact && (
          <Select
            label="เวลาเริ่ม"
            name="time"
            defaultValue={filters.time ?? ""}
          >
            <option value="">ทุกช่วงเวลา</option>
            {hours.map((hour) => (
              <option key={hour} value={hour}>
                {formatHour(hour)}
              </option>
            ))}
          </Select>
        )}
        <Input
          label="จำนวนคน"
          type="number"
          name="people"
          min="1"
          max="1000"
          placeholder="เช่น 4"
          defaultValue={filters.people}
        />
        {!compact && (
          <Input
            label="ราคาสูงสุดต่อชั่วโมง (บาท)"
            type="number"
            name="maxPrice"
            min="0"
            max="1000000"
            placeholder="เช่น 500"
            defaultValue={filters.maxPrice}
          />
        )}
        {compact && (
          <Button type="submit" className="gap-2 sm:col-span-2 xl:col-span-1">
            <Icon name="search" /> ค้นหาพื้นที่
          </Button>
        )}
      </div>
      {!compact && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <Button type="submit" className="gap-2">
            <Icon name="search" /> ค้นหาพื้นที่
          </Button>
          <Button href={AppRoutes.spaces} variant="ghost">
            ล้างตัวกรอง
          </Button>
        </div>
      )}
    </form>
  );
}
