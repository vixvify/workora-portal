"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { bookingService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { appErrorMessage, isAppError } from "@/shared/errors/app.error";
import { AppRoutes } from "@/shared/routes/routes";
import { parseForm } from "@/shared/lib/validation";
import type { BookingActionState } from "../booking";
import { BOOKING_MESSAGES } from "../booking.constants";
import { CancelBookingSchema, CreateBookingSchema, QuoteRequestSchema } from "../booking.schema";

export async function quoteBookingAction(form: FormData) {
  const token = await readAuthToken();
  const parsed = parseForm(QuoteRequestSchema, form);
  if (!parsed.success) return { message: "กรุณาตรวจสอบวันที่และเวลาจอง" };
  const path = AppRoutes.space(parsed.data.spaceId, parsed.data.date);
  if (!token) redirect(AppRoutes.loginFor(path));
  try {
    return { quote: await bookingService.getQuote(token, parsed.data) };
  } catch (error) {
    if (isAppError(error, 401)) redirect(AppRoutes.loginFor(path));
    return { message: appErrorMessage(error, "ตรวจสอบราคาไม่สำเร็จ") };
  }
}

export async function createBookingAction(
  _previous: BookingActionState,
  form: FormData,
): Promise<BookingActionState> {
  const token = await readAuthToken();
  const result = parseForm(CreateBookingSchema, form);
  if (!result.success) return { message: "กรุณาเลือกเวลาเริ่มและระยะเวลาจอง" };
  const spacePath = AppRoutes.space(result.data.spaceId, result.data.date);
  if (!token) redirect(AppRoutes.loginFor(spacePath));

  try {
    await bookingService.createBooking(token, result.data);
  } catch (error) {
    if (isAppError(error, 401)) redirect(AppRoutes.loginFor(spacePath));
    revalidatePath(AppRoutes.space(result.data.spaceId));
    return { message: appErrorMessage(error, BOOKING_MESSAGES.createFailed) };
  }

  revalidatePath(AppRoutes.space(result.data.spaceId));
  revalidatePath(AppRoutes.membership);
  revalidatePath(AppRoutes.bookings);
  return { created: true };
}

export async function cancelBookingAction(
  _previous: BookingActionState,
  form: FormData,
): Promise<BookingActionState> {
  const token = await readAuthToken();
  if (!token) redirect(AppRoutes.loginFor(AppRoutes.bookings));
  const result = parseForm(CancelBookingSchema, form);
  if (!result.success) return { message: "ไม่พบรายการจอง" };

  try {
    const { spaceId } = await bookingService.cancelBooking(token, result.data.id);
    revalidatePath(AppRoutes.space(spaceId));
    revalidatePath(AppRoutes.membership);
    revalidatePath(AppRoutes.bookings);
    return {};
  } catch (error) {
    if (isAppError(error, 401)) redirect(AppRoutes.loginFor(AppRoutes.bookings));
    return { message: appErrorMessage(error, BOOKING_MESSAGES.cancelFailed) };
  }
}
