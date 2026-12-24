import type { z } from "zod";
import type { AUTH_NOTICES } from "./auth.constants";
import type {
  AuthSessionSchema,
  AuthUserSchema,
  GoogleCallbackSchema,
  GoogleStartSchema,
  LoginSchema,
  RegisterSchema,
} from "./auth.schema";

export type AuthMode = "login" | "register";
export type AuthNotice = keyof typeof AUTH_NOTICES;
export type AuthSession = z.infer<typeof AuthSessionSchema>;
export type AuthUser = z.infer<typeof AuthUserSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type RegisterInput = Omit<
  z.infer<typeof RegisterSchema>,
  "confirmPassword"
>;
export type GoogleStart = z.infer<typeof GoogleStartSchema>;
export type GoogleCallback = z.infer<typeof GoogleCallbackSchema>;

export type AuthField = "name" | "email" | "password" | "confirmPassword";
export type AuthFieldErrors = Partial<Record<AuthField, string>>;

export type AuthFormState = {
  message?: string;
  fieldErrors?: AuthFieldErrors;
  email?: string;
  name?: string;
};
