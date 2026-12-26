import "server-only";
import type { BookingFilter, CreateBooking, QuoteRequest } from "../booking";
import { BOOKING_MESSAGES, BOOKING_PAGE_SIZE } from "../booking.constants";
import { handleBookingError } from "./booking.errors";
import { createBookingHistory } from "./booking.factory";
import type { BookingRepository } from "./booking.repository.port";

export class BookingService {
  constructor(private readonly repository: BookingRepository) {}

  async getHistory(token: string, page: number, filter?: BookingFilter, pageSize = BOOKING_PAGE_SIZE) {
    try {
      const result = await this.repository.findMany(token, page, pageSize, filter);
      return createBookingHistory(result, Date.now());
    } catch (error) {
      return handleBookingError(error, BOOKING_MESSAGES.historyFailed);
    }
  }

  async getQuote(token: string, input: QuoteRequest) {
    try {
      return await this.repository.quote(token, input);
    } catch (error) {
      return handleBookingError(error, "ตรวจสอบราคาไม่สำเร็จ กรุณาลองอีกครั้ง");
    }
  }

  async createBooking(token: string, input: CreateBooking) {
    try {
      return await this.repository.create(token, input);
    } catch (error) {
      return handleBookingError(error, BOOKING_MESSAGES.createFailed);
    }
  }

  async cancelBooking(token: string, id: string) {
    try {
      return await this.repository.cancel(token, id);
    } catch (error) {
      return handleBookingError(error, BOOKING_MESSAGES.cancelFailed);
    }
  }
}
