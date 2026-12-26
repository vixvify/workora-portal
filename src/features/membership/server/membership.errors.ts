import "server-only";
import { handleWorkoraError } from "@/shared/errors/workora.error";

const messages = {
  MEMBERSHIP_ACTIVE: "บัญชีนี้มีแพ็กเกจที่ใช้งานอยู่แล้ว",
  PLAN_CHANGED: "เงื่อนไขแพ็กเกจเปลี่ยนแล้ว กรุณาตรวจสอบอีกครั้ง",
  MEMBERSHIP_BRANCH: "กรุณาเลือกสาขาที่เปิดให้บริการ",
  VALIDATION_ERROR: "กรุณาตรวจสอบแพ็กเกจและสาขาอีกครั้ง",
};

export function handleMembershipError(error: unknown, fallback: string): never {
  return handleWorkoraError(error, fallback, messages);
}
