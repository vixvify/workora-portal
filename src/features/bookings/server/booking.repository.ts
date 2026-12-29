import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import type { BookingFilter, CreateBooking, QuoteRequest } from "../booking";
import {
  BookingHistoryPageSchema,
  BookingQuoteSchema,
  BookingSchema,
} from "../booking.schema";
import type { BookingRepository } from "./booking.repository.port";

export class BookingRepositoryImpl implements BookingRepository {
  constructor(private readonly http: WorkoraHttp) {}

  downloadCalendar(token: string, id: string) {
    return this.http.readText(
      "api/bookings/" + encodeURIComponent(id) + "/calendar",
      token,
      "text/calendar",
    );
  }

  findMany(
    token: string,
    page: number,
    pageSize: number,
    filter?: BookingFilter,
  ) {
    const query = new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
    });
    if (filter) query.set("filter", filter);
    return this.http.read(
      "api/bookings",
      BookingHistoryPageSchema,
      query,
      token,
    );
  }

  quote(token: string, request: QuoteRequest) {
    return this.http.send(
      "api/bookings/quote",
      request,
      BookingQuoteSchema,
      token,
    );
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
