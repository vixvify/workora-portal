import type { Booking, CreateBooking } from "../booking.schema";

export interface BookingRepository {
  findMany(token: string, offset: number, limit: number): Promise<Booking[]>;
  create(token: string, request: CreateBooking): Promise<Booking>;
  cancel(token: string, id: string): Promise<Booking>;
}
