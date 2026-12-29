import "server-only";
import { createFeatureErrorHandler } from "@/shared/errors/workora.error";
import { BOOKING_MESSAGES } from "../booking.constants";

export const handleBookingError = createFeatureErrorHandler({
  QUOTE_CHANGED: BOOKING_MESSAGES.quoteChanged,
  SLOT_UNAVAILABLE: BOOKING_MESSAGES.slotUnavailable,
  INVALID_BOOKING_TIME: BOOKING_MESSAGES.timeUnavailable,
  SPACE_NOT_FOUND: BOOKING_MESSAGES.spaceNotFound,
  BOOKING_NOT_FOUND: BOOKING_MESSAGES.notFound,
  CANNOT_CANCEL: BOOKING_MESSAGES.cannotCancel,
  VALIDATION_ERROR: BOOKING_MESSAGES.invalid,
});
