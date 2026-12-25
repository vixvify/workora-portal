import "server-only";
import { handleWorkoraError } from "@/shared/errors/workora.error";

const messages = {
  ADMIN_RECORD_NOT_FOUND: "ไม่พบรายการที่ต้องการ",
  VALIDATION_ERROR: "ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบฟอร์มและรูปภาพ",
  SPACE_NAME_EXISTS: "สาขานี้มีพื้นที่ชื่อนี้อยู่แล้ว",
  STALE_UPDATE: "ข้อมูลถูกแก้ไขแล้ว กรุณาโหลดหน้าใหม่ก่อนบันทึก",
  IMAGE_UNAVAILABLE: "อัปโหลดรูปภาพไม่สำเร็จ กรุณาตรวจสอบการตั้งค่า R2",
  401: "กรุณาเข้าสู่ระบบใหม่",
  403: "บัญชีนี้ไม่มีสิทธิ์จัดการระบบ",
};

export function handleAdminError(error: unknown, fallback: string): never {
  return handleWorkoraError(error, fallback, messages);
}
