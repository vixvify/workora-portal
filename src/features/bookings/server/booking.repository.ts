import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import {
  BookingHistoryPageSchema,
  BookingSchema,
  type CreateBooking,
} from "../booking.schema";
import { readBookingResult } from "./booking.errors";
import type { BookingRepository } from "./booking.repository.port";

export class BookingRepositoryImpl implements BookingRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findMany(token: string, page: number, pageSize: number) {
    const query = new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
    });
    return readBookingResult(
      () => this.http.read("api/bookings", BookingHistoryPageSchema, query, token),
      "โหลดประวัติการจองไม่สำเร็จ กรุณาลองอีกครั้ง",
    );
  }

  create(token: string, request: CreateBooking) {
    return readBookingResult(
      () => this.http.send("api/bookings", request, BookingSchema, token),
      "จองไม่สำเร็จ กรุณาลองอีกครั้ง",
    );
  }

  cancel(token: string, id: string) {
    return readBookingResult(
      () => this.http.send(`api/bookings/${encodeURIComponent(id)}/cancel`, undefined, BookingSchema, token),
      "ยกเลิกไม่สำเร็จ กรุณาลองอีกครั้ง",
    );
  }
}
