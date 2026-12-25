import { z } from "zod";

export const PublicIdSchema = z.guid();
export const CalendarDateSchema = z.iso.date();
export const ReservationDateSchema = CalendarDateSchema.refine(
  (date) => date < "9999-12-31",
  "Date is outside the availability range.",
);
export const StartHourSchema = z.number().int().min(0).max(23);
export const DurationHoursSchema = z.number().int().min(1).max(24);

export function firstSearchParam(value: unknown): string | undefined {
  const param: unknown = Array.isArray(value) ? value[0] : value;
  return typeof param === "string" ? param : undefined;
}

export function integerText(schema: z.ZodNumber) {
  return z.string().regex(/^\d+$/).transform(Number).pipe(schema);
}

export function optionalSearchParam<T extends z.ZodType>(schema: T) {
  return z.unknown().transform((value) => schema.safeParse(firstSearchParam(value)).data).optional();
}

export function parseForm<T extends z.ZodObject>(schema: T, form: FormData) {
  const fields = Object.keys(schema.shape).map((key) => [key, form.get(key)]);
  return schema.safeParse(Object.fromEntries(fields));
}
