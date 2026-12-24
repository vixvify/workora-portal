import "server-only";
import { createBookingHistory } from "../booking.factory";
import { BOOKING_PAGE_SIZE, type CreateBooking } from "../booking.schema";
import type { BookingRepository } from "./booking.repository.port";

export class BookingService {
  constructor(private readonly repository: BookingRepository) {}

  async getHistory(token: string, page: number, pageSize = BOOKING_PAGE_SIZE) {
    const result = await this.repository.findMany(token, page, pageSize);
    return createBookingHistory(result, Date.now());
  }

  createBooking(token: string, input: CreateBooking) {
    return this.repository.create(token, input);
  }

  cancelBooking(token: string, id: string) {
    return this.repository.cancel(token, id);
  }
}
