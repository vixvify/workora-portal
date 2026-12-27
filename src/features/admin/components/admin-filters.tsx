"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { bookingFilters } from "@/features/bookings/booking";
import { Button } from "@/shared/components/ui/button";
import { Input, Select } from "@/shared/components/ui/input";
import { useFilterSubmit } from "@/shared/hooks/use-filter-submit";
import type { AdminBookingQuery, AdminBranch, MemberQuery } from "../admin";
import { AdminRoutes } from "../admin.routes";
import {
  BookingFilterFormSchema,
  MemberFilterFormSchema,
  SpaceFilterSchema,
} from "../admin.schema";

type BranchOptions = readonly Pick<AdminBranch, "id" | "name">[];
export function BookingFilters({
  filters: { branch, date, filter, search },
  branches,
}: {
  filters: AdminBookingQuery;
  branches: BranchOptions;
}) {
  const { submit, pending } = useFilterSubmit(AdminRoutes.bookings);
  const { register, handleSubmit } = useForm({
    resolver: zodResolver(BookingFilterFormSchema),
    mode: "onTouched",
    defaultValues: {
      branch: branch ?? "",
      date: date ?? "",
      filter: filter ?? "",
      search: search ?? "",
    },
  });
  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="admin-catalog-form surface-panel grid items-end p-5 gap-3 sm:grid-cols-2 xl:grid-cols-3"
    >
      <Input
        {...register("search")}
        label="ค้นหารายการ"
        placeholder="รหัสจอง ชื่อพื้นที่ หรืออีเมล"
        maxLength={150}
      />
      <Select {...register("filter")} label="สถานะ">
        <option value="">ทุกสถานะ</option>
        {Object.entries(bookingFilters).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </Select>
      <Select {...register("branch")} label="สาขา">
        <option value="">ทุกสาขา</option>
        {branches.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </Select>
      <Input {...register("date")} label="วันที่เข้าใช้งาน" type="date" />
      <Button type="submit" disabled={pending} variant="outline">
        แสดงผล
      </Button>
      {(branch || date || filter || search) && (
        <Button href={AdminRoutes.bookings} variant="ghost">
          ล้างตัวกรอง
        </Button>
      )}
    </form>
  );
}

export function MemberFilters({ search, expired }: MemberQuery) {
  const { submit, pending } = useFilterSubmit(AdminRoutes.memberships);
  const { register, handleSubmit } = useForm({
    resolver: zodResolver(MemberFilterFormSchema),
    mode: "onTouched",
    defaultValues: { search: search ?? "", expired: expired ?? "false" },
  });
  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="admin-catalog-form grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_12rem_auto_auto]"
    >
      <Input
        {...register("search")}
        label="ค้นหาสมาชิก"
        placeholder="อีเมลหรือชื่อแพ็กเกจ"
        maxLength={150}
      />
      <Select {...register("expired")} label="สถานะ">
        <option value="false">ใช้งานอยู่</option>
        <option value="true">หมดอายุ</option>
      </Select>
      <Button type="submit" disabled={pending}>
        แสดงผล
      </Button>
      {(search || expired === "true") && (
        <Button href={AdminRoutes.memberships} variant="ghost">
          ล้างตัวกรอง
        </Button>
      )}
    </form>
  );
}

export function SpaceFilters({
  branch,
  branches,
}: {
  branch?: string;
  branches: BranchOptions;
}) {
  const { submit, pending } = useFilterSubmit(AdminRoutes.spaces);
  const { register, handleSubmit } = useForm({
    resolver: zodResolver(SpaceFilterSchema),
    mode: "onTouched",
    defaultValues: { branch: branch ?? "" },
  });
  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="flex flex-wrap items-end gap-3"
    >
      <Select {...register("branch")} label="สาขา">
        <option value="">ทุกสาขา</option>
        {branches.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </Select>
      <Button type="submit" disabled={pending} variant="outline">
        แสดงผล
      </Button>
    </form>
  );
}
