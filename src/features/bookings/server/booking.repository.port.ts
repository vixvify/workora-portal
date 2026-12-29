import type { PaginatedResponse } from "@/shared/types/response";
import type {
  Booking,
  BookingFilter,
  BookingQuote,
  CreateBooking,
  QuoteRequest,
} from "../booking";

export interface BookingRepository {
  downloadCalendar(token: string, id: string): Promise<string>;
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
