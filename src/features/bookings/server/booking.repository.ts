import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import { BookingSchema, type CreateBooking } from "../booking.schema";
import type { BookingRepository } from "./booking.repository.port";

export class BookingRepositoryImpl implements BookingRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findMany(token: string, offset: number, limit: number) {
    const query = new URLSearchParams({
      offset: String(offset),
      limit: String(limit),
    });
    return this.http.read("api/bookings", BookingSchema.array(), query, token);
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
