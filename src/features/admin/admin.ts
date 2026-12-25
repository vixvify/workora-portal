import type { z } from "zod";
import type { AdminBookingPageSchema, AdminBranchSchema, AdminSpaceSchema, BranchFormSchema, SpaceFormSchema } from "./admin.schema";

export type AdminBranch = z.infer<typeof AdminBranchSchema>;
export type AdminSpace = z.infer<typeof AdminSpaceSchema>;
export type AdminBookingPage = z.infer<typeof AdminBookingPageSchema>;
export type BranchInput = z.infer<typeof BranchFormSchema>;
export type SpaceInput = z.infer<typeof SpaceFormSchema>;
export type AdminFormResult = { message?: string; saved?: true };

export const SPACE_TYPE_LABELS: Record<AdminSpace["type"], string> = {
  HotDesk: "โต๊ะทำงาน",
  MeetingRoom: "ห้องประชุม",
  PrivateOffice: "ห้องส่วนตัว",
};

export const SPACE_STATUS_LABELS: Record<AdminSpace["status"], string> = {
  Active: "เปิดใช้งาน",
  Maintenance: "ปิดซ่อม",
  Inactive: "ปิดใช้งาน",
};

export const BOOKING_STATUS_LABELS: Record<AdminBookingPage["items"][number]["status"], string> = {
  Confirmed: "ยืนยันแล้ว",
  PendingPayment: "รอชำระเงิน",
  Completed: "เสร็จสิ้น",
  Cancelled: "ยกเลิกแล้ว",
  Expired: "หมดอายุ",
};
