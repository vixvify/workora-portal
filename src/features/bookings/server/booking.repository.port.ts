import type { PaginatedResponse } from "@/shared/types/response";
import type { Booking, BookingFilter, BookingQuote, CreateBooking, QuoteRequest } from "../booking";

export interface BookingRepository {
  findMany(
    token: string,
    page: number,
    pageSize: number,
    filter?: BookingFilter,
  ): Promise<PaginatedResponse<Booking>>;
  quote(token: string, request: QuoteRequest): Promise<BookingQuote>;
  create(token: string, request: CreateBooking): Promise<Booking>;
  cancel(token: string, id: string): Promise<Booking>;
}
