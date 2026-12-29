import { z } from "zod";
import { SpaceAvailabilityQuerySchema } from "@/features/spaces/space.schema";
import { optionalSearchParam, PublicIdSchema } from "@/shared/lib/validation";
import type { AuthField, AuthFieldErrors } from "./auth";
import { AdminRoutes } from "@/features/admin/admin.routes";
import { AppRoutes } from "@/shared/routes/routes";
import {
  AUTH_MESSAGES,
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
      .max(100, AUTH_MESSAGES.name.max)
      .refine((name) => !/\p{Cc}/u.test(name), AUTH_MESSAGES.name.invalid),
    email: EmailSchema,
    password: RegisterPasswordSchema,
    confirmPassword: z.string().min(1, AUTH_MESSAGES.confirmPassword.required),
  })
  .refine(
    ({ name, email, password }) => {
      const localPart = email.slice(0, email.lastIndexOf("@"));
      const candidate = password.toLowerCase();
      return (
        candidate !== name.toLowerCase() &&
        candidate !== email &&
        candidate !== localPart
      );
    },
    { message: AUTH_MESSAGES.password.accountIdentifier, path: ["password"] },
  )
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: AUTH_MESSAGES.confirmPassword.mismatch,
    path: ["confirmPassword"],
  });

export function authFieldErrors(error: z.ZodError): AuthFieldErrors {
  const fields: AuthField[] = ["name", "email", "password", "confirmPassword"];
  const errors: AuthFieldErrors = {};
  for (const issue of error.issues) {
    const field = fields.find((name) => name === issue.path[0]);
    if (field && errors[field] === undefined) errors[field] = issue.message;
  }
  return errors;
}

export const AuthModeSchema = z.enum(["login", "register"]);
export const GoogleSignInFormSchema = z.object({
  mode: AuthModeSchema,
  next: z.string().optional(),
});
export const GoogleSignInNoticeSchema = z.enum(["success", "failed"]);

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
  role: z.enum(["Customer", "Admin"]).default("Customer"),
});

const GoogleUrlSchema = z.url({
  protocol: /^https$/,
  hostname: /^accounts\.google\.com$/,
});

export function GoogleAuthorizationSchema(redirectUri: string) {
  return GoogleUrlSchema.transform((value, ctx) => {
    const url = new URL(value);
    const params = url.searchParams;
    const state = AuthTokenSchema.safeParse(params.get("state")).data;

    if (
      !state ||
      url.origin !== "https://accounts.google.com" ||
      url.username ||
      url.password ||
      url.hash ||
      url.pathname !== "/o/oauth2/v2/auth" ||
      params.get("response_type") !== "code" ||
      params.get("redirect_uri") !== redirectUri ||
      params.get("code_challenge_method") !== "S256" ||
      !params.get("code_challenge")
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Invalid Google authorization URL.",
      });
      return z.NEVER;
    }

    return { authorizationUrl: url.href, state };
  });
}

export const GoogleStartSchema = z.object({
  authorizationUrl: GoogleUrlSchema,
  transaction: AuthTokenSchema,
});

export const GoogleCallbackSchema = z.object({
  code: z.string().min(1).max(4096),
  state: AuthTokenSchema,
});

export function GoogleCallbackRequestSchema(expectedState: string) {
  return GoogleCallbackSchema.extend({
    transaction: AuthTokenSchema,
    redirectUri: z.string(),
  }).refine(({ state }) => state === expectedState, {
    message: "Invalid OAuth state.",
    path: ["state"],
  });
}

export const GoogleFlowCookieSchema = z.object({
  transaction: AuthTokenSchema,
  state: AuthTokenSchema,
  mode: AuthModeSchema,
  next: z.string().max(128).optional(),
});

export function getAuthDestination(value: unknown) {
  if (
    value === AppRoutes.membership ||
    value === AppRoutes.bookings ||
    value === AdminRoutes.home
  )
    return value;
  if (
    typeof value !== "string" ||
    value.length > 128 ||
    !value.startsWith("/spaces/")
  )
    return undefined;
  const [pathname, search] = value.split("?", 2);
  const id = PublicIdSchema.safeParse(pathname.slice("/spaces/".length)).data;
  if (!id) return undefined;
  const { date, time, durationHours } = SpaceAvailabilityQuerySchema.parse(
    Object.fromEntries(new URLSearchParams(search)),
  );
  return AppRoutes.space(id, date, time, durationHours);
}

const AuthDestinationSchema = z.unknown().transform(getAuthDestination);

export const AuthPageQuerySchema = z.object({
  next: optionalSearchParam(AuthDestinationSchema),
});
