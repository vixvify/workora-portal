import "server-only";
import { createServiceRequest } from "@/shared/lib/service-request";
import { handleBookingError } from "./booking.errors";
import type { BookingFilter, CreateBooking, QuoteRequest } from "../booking";
import { BOOKING_MESSAGES, BOOKING_PAGE_SIZE } from "../booking.constants";
import { createBookingHistory } from "./booking.factory";
import type { BookingRepository } from "./booking.repository.port";

const request = createServiceRequest(handleBookingError);

export class BookingService {
  constructor(private readonly repository: BookingRepository) {}

  downloadCalendar(token: string, id: string) {
    return request(BOOKING_MESSAGES.calendarFailed, () =>
      this.repository.downloadCalendar(token, id),
    );
  }

  getHistory(
    token: string,
    page: number,
    filter?: BookingFilter,
    pageSize = BOOKING_PAGE_SIZE,
  ) {
    return request(BOOKING_MESSAGES.historyFailed, async () => {
      const result = await this.repository.findMany(
        token,
        page,
        pageSize,
        filter,
      );
      return createBookingHistory(result, Date.now());
    });
  }

  getQuote(token: string, input: QuoteRequest) {
    return request(BOOKING_MESSAGES.quoteFailed, () =>
      this.repository.quote(token, input),
    );
  }

  createBooking(token: string, input: CreateBooking) {
    return request(BOOKING_MESSAGES.createFailed, () =>
      this.repository.create(token, input),
    );
  }

  cancelBooking(token: string, id: string) {
    return request(BOOKING_MESSAGES.cancelFailed, () =>
      this.repository.cancel(token, id),
    );
  }
}
