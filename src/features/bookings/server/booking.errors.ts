import "server-only";
import { handleWorkoraError } from "@/shared/errors/workora.error";

const messages = {
  QUOTE_CHANGED: "ราคาหรือสิทธิ์สมาชิกเปลี่ยนแล้ว กรุณาตรวจสอบยอดใหม่",
  SLOT_UNAVAILABLE: "ช่วงเวลาที่เลือกไม่ว่างแล้ว กรุณาเลือกเวลาใหม่",
  INVALID_BOOKING_TIME: "ช่วงเวลานี้จองไม่ได้ กรุณาดูตารางอีกครั้ง",
  SPACE_NOT_FOUND: "ไม่พบพื้นที่ที่เลือก",
  BOOKING_NOT_FOUND: "ไม่พบรายการจอง",
  CANNOT_CANCEL: "ไม่สามารถยกเลิกการจองรายการนี้ได้",
  VALIDATION_ERROR: "ข้อมูลการจองไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง",
};

export function handleBookingError(error: unknown, fallback: string): never {
  return handleWorkoraError(error, fallback, messages);
}
