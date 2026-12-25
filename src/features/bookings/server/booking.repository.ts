import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import type { CreateBooking } from "../booking";
import { BookingHistoryPageSchema, BookingSchema } from "../booking.schema";
import type { BookingRepository } from "./booking.repository.port";

export class BookingRepositoryImpl implements BookingRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findMany(token: string, page: number, pageSize: number) {
    const query = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
    return this.http.read("api/bookings", BookingHistoryPageSchema, query, token);
  }

  create(token: string, request: CreateBooking) {
    return this.http.send("api/bookings", request, BookingSchema, token);
  }

  cancel(token: string, id: string) {
    return this.http.send(
      `api/bookings/${encodeURIComponent(id)}/cancel`,
      undefined,
      BookingSchema,
      token,
    );
  }
}
