import { z } from "zod";
import { PublicIdSchema } from "@/shared/lib/validation";
import { AppRoutes } from "@/shared/routes/routes";
import {
  AUTH_NOTICES,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from "./auth.constants";

const EmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("กรุณากรอกอีเมลให้ถูกต้อง").max(254));

const PasswordSchema = z
  .string()
  .min(1, "กรุณากรอกรหัสผ่าน")
  .max(PASSWORD_MAX_LENGTH * 2);

export const LoginSchema = z.object({
  email: EmailSchema,
  password: PasswordSchema,
});

export const RegisterSchema = LoginSchema.extend({
  name: z.string().trim().min(2, "กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร").max(100),
  password: PasswordSchema.refine((password) => {
    const length = Array.from(password).length;
    return length >= PASSWORD_MIN_LENGTH && length <= PASSWORD_MAX_LENGTH;
  }, `รหัสผ่านต้องมี ${PASSWORD_MIN_LENGTH}–${PASSWORD_MAX_LENGTH} ตัวอักษร`),
  confirmPassword: PasswordSchema,
}).refine(({ password, confirmPassword }) => password === confirmPassword, {
  message: "รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน",
  path: ["confirmPassword"],
});

export const AuthModeSchema = z.enum(["login", "register"]);
export const AuthNoticeSchema = z.custom<keyof typeof AUTH_NOTICES>(
  (value) => typeof value === "string" && Object.hasOwn(AUTH_NOTICES, value),
);
export const AuthTokenSchema = z
  .string()
  .min(32)
  .max(2048)
  .regex(/^[A-Za-z0-9_.~-]+$/);

export const AuthSessionSchema = z.object({
  token: AuthTokenSchema,
  expiresAt: z.iso
    .datetime({ offset: true })
    .refine((value) => Date.parse(value) > Date.now()),
});

export const AuthUserSchema = z.object({
  id: PublicIdSchema,
  name: z.string().min(1).max(100),
  email: z.email().max(254),
});

export const GoogleStartSchema = z.object({
  authorizationUrl: z.url({
    protocol: /^https$/,
    hostname: /^accounts\.google\.com$/,
  }),
  transaction: AuthTokenSchema,
});

export const GoogleCallbackSchema = z.object({
  code: z.string().min(1).max(4096),
  state: AuthTokenSchema,
});

export const GoogleFlowCookieSchema = z.object({
  transaction: AuthTokenSchema,
  state: AuthTokenSchema,
  mode: AuthModeSchema,
  next: z.string().max(128).optional(),
});

export function getAuthDestination(value: unknown) {
  if (value === AppRoutes.bookings) return value;
  if (
    typeof value !== "string" ||
    value.length > 128 ||
    !value.startsWith("/spaces/")
  )
    return undefined;
  const [pathname, search] = value.split("?", 2);
  const id = PublicIdSchema.safeParse(pathname.slice("/spaces/".length)).data;
  if (!id) return undefined;
  const date = z.iso
    .date()
    .safeParse(new URLSearchParams(search).get("date")).data;
  return AppRoutes.space(id, date);
}
