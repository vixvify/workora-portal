"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { bookingService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { WorkoraHttpError } from "@/shared/lib/workora-http";
import { AppRoutes } from "@/shared/routes/routes";
import {
  BookingIdSchema,
  CreateBookingSchema,
  type BookingActionState,
} from "../booking.schema";

export async function createBookingAction(
  _previous: BookingActionState,
  form: FormData,
): Promise<BookingActionState> {
  const token = await readAuthToken();
  const result = CreateBookingSchema.safeParse({
    spaceId: form.get("spaceId"),
    date: form.get("date"),
    startHour: form.get("startHour"),
    durationHours: form.get("durationHours"),
  });
  if (!result.success) return { message: "กรุณาเลือกเวลาเริ่มและระยะเวลาจอง" };
  const spacePath = AppRoutes.space(result.data.spaceId, result.data.date);
  if (!token) redirect(AppRoutes.loginFor(spacePath));

  try {
    await bookingService.createBooking(token, result.data);
  } catch (error) {
    if (error instanceof WorkoraHttpError) {
      if (error.status === 401) redirect(AppRoutes.loginFor(spacePath));
      if (error.status === 409) {
        revalidatePath(AppRoutes.space(result.data.spaceId));
        return { message: "ช่วงเวลาที่เลือกไม่ว่างแล้ว กรุณาเลือกเวลาใหม่" };
      }
      if (error.status === 400 || error.status === 404)
        return {
          message: "พื้นที่หรือช่วงเวลานี้จองไม่ได้ กรุณาดูตารางอีกครั้ง",
        };
    }
    return { message: "จองไม่สำเร็จ กรุณาลองอีกครั้ง" };
  }

  revalidatePath(AppRoutes.space(result.data.spaceId));
  revalidatePath(AppRoutes.bookings);
  redirect(`${AppRoutes.bookings}?created=1`);
}

export async function cancelBookingAction(
  _previous: BookingActionState,
  form: FormData,
): Promise<BookingActionState> {
  const token = await readAuthToken();
  if (!token) redirect(AppRoutes.loginFor(AppRoutes.bookings));
  const id = BookingIdSchema.safeParse(form.get("id"));
  if (!id.success) return { message: "ไม่พบรายการจอง" };

  let spaceId: string;
  try {
    const booking = await bookingService.cancelBooking(token, id.data);
    spaceId = booking.spaceId;
  } catch (error) {
    if (error instanceof WorkoraHttpError) {
      if (error.status === 401)
        redirect(AppRoutes.loginFor(AppRoutes.bookings));
      if (error.status === 409)
        return { message: "ไม่สามารถยกเลิกได้หลังเวลาเริ่มจอง" };
      if (error.status === 404) return { message: "ไม่พบรายการจอง" };
    }
    return { message: "ยกเลิกไม่สำเร็จ กรุณาลองอีกครั้ง" };
  }

  revalidatePath(AppRoutes.space(spaceId));
  revalidatePath(AppRoutes.bookings);
  return {};
}
