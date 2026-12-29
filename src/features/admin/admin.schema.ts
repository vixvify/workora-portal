import { adminLines } from "./admin-lines.schema";
import { ADMIN_MESSAGES } from "./admin.constants";
import { BookingFilterSchema } from "@/features/bookings/booking.schema";
import { z } from "zod";
import { PaginatedResponseSchema } from "@/shared/lib/api-response";
import { PageNumberSchema } from "@/shared/lib/pagination";
import { PublicImageSchema } from "@/shared/lib/public-image.schema";
import {
  integerText,
  optionalSearchParam,
  PublicIdSchema,
  ReservationDateSchema,
} from "@/shared/lib/validation";

const TimeSchema = z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/);
const TimeInputSchema = TimeSchema.transform((value) => value + ":00");
const RevisionSchema = z.iso.datetime();
const SpaceTypeSchema = z.enum(["HotDesk", "MeetingRoom", "PrivateOffice"]);
const SpaceStatusSchema = z.enum(["Active", "Maintenance", "Inactive"]);
const BookingStatusSchema = z.enum([
  "PendingPayment",
  "Confirmed",
  "Completed",
  "Cancelled",
  "Expired",
]);

export const AdminBranchSchema = z.object({
  id: PublicIdSchema,
  name: z.string(),
  address: z.string(),
  district: z.string().nullable(),
  transit: z.string().nullable(),
  description: z.string().nullable(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  openTime: TimeSchema,
  closeTime: TimeSchema,
  isActive: z.boolean(),
  imageUrl: PublicImageSchema.nullable(),
  imageAlt: z.string().nullable(),
  updatedAt: RevisionSchema,
});

export const AdminSpaceSchema = z.object({
  id: PublicIdSchema,
  branchId: PublicIdSchema,
  branchName: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  type: SpaceTypeSchema,
  floor: z.number().int(),
  capacity: z.number().int(),
  hourlyRate: z.number(),
  amenities: z.array(z.string()),
  status: SpaceStatusSchema,
  imageUrl: PublicImageSchema.nullable(),
  imageAlt: z.string().nullable(),
  updatedAt: RevisionSchema,
});

export const AdminBookingPageSchema = PaginatedResponseSchema(
  z.object({
    id: PublicIdSchema,
    bookingNumber: z.string(),
    branchName: z.string(),
    spaceName: z.string(),
    customerEmail: z.string(),
    startAt: z.iso.datetime(),
    endAt: z.iso.datetime(),
    totalAmount: z.number(),
    status: BookingStatusSchema,
  }),
);

const CountSchema = z.number().int().nonnegative();
export const AdminOverviewSchema = z.object({
  branches: CountSchema,
  activeBranches: CountSchema,
  spaces: CountSchema,
  activeSpaces: CountSchema,
  activeMembers: CountSchema,
  todayBookings: CountSchema,
  todayBookingValue: z.number().nonnegative(),
  todayCancellations: CountSchema,
});

const AdminSearchSchema = z.object({
  search: optionalSearchParam(z.string().trim().min(1).max(150)),
  page: optionalSearchParam(PageNumberSchema),
});

export const MemberQuerySchema = AdminSearchSchema.extend({
  expired: optionalSearchParam(z.enum(["true", "false"])),
});

export const MemberPageSchema = PaginatedResponseSchema(
  z.object({
    id: PublicIdSchema,
    email: z.string(),
    planName: z.string(),
    branchName: z.string().nullable(),
    startsOn: z.iso.date(),
    lastDay: z.iso.date(),
    amountPaid: CountSchema,
  }),
);

export const AdminBookingsQuerySchema = AdminSearchSchema.extend({
  filter: optionalSearchParam(BookingFilterSchema),
  branch: optionalSearchParam(PublicIdSchema),
  date: optionalSearchParam(ReservationDateSchema),
});

const textField = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((value) => value || null);
const decimalText = z
  .string()
  .trim()
  .regex(/^-?\d+(?:\.\d+)?$/)
  .transform(Number);
const coordinates = (limit: number) =>
  z.union([
    z.literal("").transform(() => null),
    decimalText.pipe(z.number().min(-limit).max(limit)),
  ]);

const RecordImageFormSchema = z.object({
  imageAlt: textField(150),
  removeImage: z.boolean(),
  updatedAt: z.union([z.literal("").transform(() => null), RevisionSchema]),
});

export const BranchFormSchema = RecordImageFormSchema.extend({
  name: z.string().trim().min(1, ADMIN_MESSAGES.branchName).max(150),
  address: z.string().trim().min(1, ADMIN_MESSAGES.address).max(1000),
  district: textField(150),
  transit: textField(250),
  description: textField(4000),
  latitude: coordinates(85),
  longitude: coordinates(180),
  openTime: TimeInputSchema,
  closeTime: TimeInputSchema,
  isActive: z.enum(["true", "false"]).transform((value) => value === "true"),
})
  .refine(({ openTime, closeTime }) => openTime < closeTime, {
    message: ADMIN_MESSAGES.hours,
    path: ["closeTime"],
  })
  .refine(
    ({ openTime, closeTime, isActive }) => {
      const firstHour =
        Number(openTime.slice(0, 2)) + (openTime.slice(3, 5) === "00" ? 0 : 1);
      return (
        !isActive ||
        openTime >= closeTime ||
        firstHour < Number(closeTime.slice(0, 2))
      );
    },
    { message: ADMIN_MESSAGES.fullHour, path: ["closeTime"] },
  )
  .refine(
    ({ latitude, longitude, isActive }) =>
      (latitude !== null && longitude !== null) ||
      (!isActive && latitude === null && longitude === null),
    { message: ADMIN_MESSAGES.coordinates, path: ["latitude"] },
  );

export const SpaceFormSchema = RecordImageFormSchema.extend({
  branchId: z.string().min(1, ADMIN_MESSAGES.branch).pipe(PublicIdSchema),
  name: z.string().trim().min(1, ADMIN_MESSAGES.spaceName).max(150),
  description: textField(4000),
  type: SpaceTypeSchema,
  floor: z
    .string()
    .regex(/^-?\d+$/)
    .transform(Number)
    .pipe(z.number().int().min(-20).max(200)),
  capacity: integerText(z.number().int().min(1).max(1000)),
  hourlyRate: z
    .string()
    .regex(/^\d+(?:\.\d{1,2})?$/)
    .transform(Number)
    .pipe(z.number().min(0).max(1000000)),
  amenities: adminLines(80),
  status: SpaceStatusSchema,
});

export const MAX_ADMIN_IMAGE_BYTES = 5 * 1024 * 1024;
export const ADMIN_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const AdminImageFormSchema = z
  .file()
  .min(1, ADMIN_MESSAGES.imageEmpty)
  .max(MAX_ADMIN_IMAGE_BYTES, ADMIN_MESSAGES.imageSize)
  .mime([...ADMIN_IMAGE_TYPES], ADMIN_MESSAGES.imageType);

export const AdminCatalogSchema = z.discriminatedUnion("kind", [
  BranchFormSchema.safeExtend({
    kind: z.literal("branches"),
    image: AdminImageFormSchema.optional(),
  }),
  SpaceFormSchema.extend({
    kind: z.literal("spaces"),
    image: AdminImageFormSchema.optional(),
  }),
]);
export type CatalogFormValues = z.input<typeof AdminCatalogSchema>;

export const SpaceFilterSchema = z.object({
  branch: z.literal("").or(PublicIdSchema),
});
export const BookingFilterFormSchema = AdminBookingsQuerySchema.omit({
  page: true,
});
export const MemberFilterFormSchema = MemberQuerySchema.omit({ page: true });
