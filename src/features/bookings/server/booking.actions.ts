"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { bookingService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { appErrorMessage, isAppError } from "@/shared/errors/app.error";
import { AppRoutes } from "@/shared/routes/routes";
import type { BookingActionState, QuoteRequest } from "../booking";
import { BOOKING_MESSAGES } from "../booking.constants";
import {
  BookingIdSchema,
  CancelBookingSchema,
  CreateBookingSchema,
  QuoteRequestSchema,
} from "../booking.schema";

function bookingReturnPath({
  spaceId,
  date,
  startHour,
  durationHours,
}: QuoteRequest) {
  return AppRoutes.space(spaceId, date, startHour, durationHours);
}

async function requireBookingToken(path: string) {
  const token = await readAuthToken();
  if (!token) redirect(AppRoutes.loginFor(path));
  return token;
}

function revalidateBooking(spaceId: string) {
  revalidatePath(AppRoutes.space(spaceId));
  revalidatePath(AppRoutes.membership);
  revalidatePath(AppRoutes.bookings);
}

export async function downloadCalendarAction(id: unknown) {
  const token = await requireBookingToken(AppRoutes.bookings);
  const result = BookingIdSchema.safeParse(id);
  if (!result.success) return { message: BOOKING_MESSAGES.notFound };
  try {
    return {
      calendar: await bookingService.downloadCalendar(token, result.data),
    };
  } catch (error) {
    if (isAppError(error, 401))
      redirect(AppRoutes.loginFor(AppRoutes.bookings));
    return { message: appErrorMessage(error, BOOKING_MESSAGES.calendarFailed) };
  }
}

export async function quoteBookingAction(input: unknown) {
  const parsed = QuoteRequestSchema.safeParse(input);
  if (!parsed.success) return { message: BOOKING_MESSAGES.invalidTime };
  const path = bookingReturnPath(parsed.data);
  const token = await requireBookingToken(path);
  try {
    return { quote: await bookingService.getQuote(token, parsed.data) };
  } catch (error) {
    if (isAppError(error, 401)) redirect(AppRoutes.loginFor(path));
    if (isAppError(error, 409))
      revalidatePath(AppRoutes.space(parsed.data.spaceId));
    return { message: appErrorMessage(error, BOOKING_MESSAGES.quoteFailed) };
  }
}

export async function createBookingAction(
  input: unknown,
): Promise<BookingActionState> {
  const result = CreateBookingSchema.safeParse(input);
  if (!result.success) return { message: BOOKING_MESSAGES.selectTime };
  const spacePath = bookingReturnPath(result.data);
  const token = await requireBookingToken(spacePath);

  try {
    await bookingService.createBooking(token, result.data);
  } catch (error) {
    if (isAppError(error, 401)) redirect(AppRoutes.loginFor(spacePath));
    revalidatePath(AppRoutes.space(result.data.spaceId));
    return { message: appErrorMessage(error, BOOKING_MESSAGES.createFailed) };
  }

  revalidateBooking(result.data.spaceId);
  return { created: true };
}

export async function cancelBookingAction(
  input: unknown,
): Promise<BookingActionState> {
  const token = await requireBookingToken(AppRoutes.bookings);
  const result = CancelBookingSchema.safeParse(input);
  if (!result.success) return { message: BOOKING_MESSAGES.notFound };

  try {
    const { spaceId } = await bookingService.cancelBooking(
      token,
      result.data.id,
    );
    revalidateBooking(spaceId);
    return {};
  } catch (error) {
    if (isAppError(error, 401))
      redirect(AppRoutes.loginFor(AppRoutes.bookings));
    return { message: appErrorMessage(error, BOOKING_MESSAGES.cancelFailed) };
  }
}
