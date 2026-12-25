import type { PaginatedResponse } from "@/shared/types/response";
import type { Booking, CreateBooking } from "../booking";

export interface BookingRepository {
  findMany(
    token: string,
    page: number,
    pageSize: number,
  ): Promise<PaginatedResponse<Booking>>;
  create(token: string, request: CreateBooking): Promise<Booking>;
  cancel(token: string, id: string): Promise<Booking>;
}
