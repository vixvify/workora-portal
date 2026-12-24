import { z } from "zod";
import { PublicIdSchema } from "@/shared/lib/validation";
import { AppRoutes } from "@/shared/routes/routes";
import {
  AUTH_MESSAGES,
  AUTH_NOTICES,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from "./auth.constants";

const EmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, AUTH_MESSAGES.email.required)
  .max(254, AUTH_MESSAGES.email.max)
  .pipe(z.email(AUTH_MESSAGES.email.invalid));

const LoginPasswordSchema = z
  .string()
  .min(1, AUTH_MESSAGES.password.required)
  .max(PASSWORD_MAX_LENGTH * 2, AUTH_MESSAGES.password.max);

const RegisterPasswordSchema = z
  .string()
  .min(1, AUTH_MESSAGES.password.required)
  .refine(
    (password) => Array.from(password).length >= PASSWORD_MIN_LENGTH,
    AUTH_MESSAGES.password.min,
  )
  .refine(
    (password) => Array.from(password).length <= PASSWORD_MAX_LENGTH,
    AUTH_MESSAGES.password.max,
  );

export const LoginSchema = z.object({
  email: EmailSchema,
  password: LoginPasswordSchema,
});

export const RegisterSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, AUTH_MESSAGES.name.required)
      .min(2, AUTH_MESSAGES.name.min)
      .max(100, AUTH_MESSAGES.name.max),
    email: EmailSchema,
    password: RegisterPasswordSchema,
    confirmPassword: z.string().min(1, AUTH_MESSAGES.confirmPassword.required),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: AUTH_MESSAGES.confirmPassword.mismatch,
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
