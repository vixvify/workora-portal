import "server-only";
import { createBookingHistory } from "../booking.factory";
import type { CreateBooking } from "../booking.schema";
import type { BookingRepository } from "./booking.repository.port";

const pageSize = 20;

export class BookingService {
  constructor(private readonly repository: BookingRepository) {}

  async getHistory(token: string, page: number) {
    const records = await this.repository.findMany(
      token,
      (page - 1) * pageSize,
      pageSize + 1,
    );
    return createBookingHistory(records, pageSize, Date.now());
  }

  createBooking(token: string, input: CreateBooking) {
    return this.repository.create(token, input);
  }

  cancelBooking(token: string, id: string) {
    return this.repository.cancel(token, id);
  }
}
