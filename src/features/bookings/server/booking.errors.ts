import "server-only";
import { WorkoraHttpError } from "@/shared/lib/workora-http";

const messages: Readonly<Record<string, string>> = {
  SLOT_UNAVAILABLE: "ช่วงเวลาที่เลือกไม่ว่างแล้ว กรุณาเลือกเวลาใหม่",
  INVALID_BOOKING_TIME: "ช่วงเวลานี้จองไม่ได้ กรุณาดูตารางอีกครั้ง",
  SPACE_NOT_FOUND: "ไม่พบพื้นที่ที่เลือก",
  BOOKING_NOT_FOUND: "ไม่พบรายการจอง",
  CANNOT_CANCEL: "ไม่สามารถยกเลิกการจองรายการนี้ได้",
  VALIDATION_ERROR: "ข้อมูลการจองไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง",
};

export class BookingError extends Error {
  constructor(readonly code: string, message: string, cause?: unknown) {
    super(message, { cause });
    this.name = "BookingError";
  }
}

export function missingBookingSession(error: unknown) {
  return error instanceof BookingError && error.code === "UNAUTHORIZED";
}

export async function readBookingResult<T>(operation: () => Promise<T>, fallback: string) {
  try {
    return await operation();
  } catch (error) {
    if (error instanceof WorkoraHttpError) {
      const code = error.status === 401 ? "UNAUTHORIZED" : (error.statusCode ?? "BOOKING_UNAVAILABLE");
      throw new BookingError(code, Object.hasOwn(messages, code) ? messages[code] : fallback, error);
    }
    throw new BookingError("BOOKING_UNAVAILABLE", fallback, error);
  }
}
