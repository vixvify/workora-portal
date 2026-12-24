"use client";

import { useActionState, useState, type FormEvent } from "react";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Input } from "@/shared/components/ui/input";
import type {
  AuthField,
  AuthFieldErrors,
  AuthFormState,
  AuthMode,
} from "../auth";
import { PASSWORD_MAX_LENGTH } from "../auth.constants";
import { LoginSchema, RegisterSchema } from "../auth.schema";
import { loginAction, registerAction } from "../server/auth.actions";

type CredentialsFormProps = {
  mode: AuthMode;
  enabled: boolean;
  next?: string;
};

type FormValues = Record<AuthField, string>;

function validateValues(mode: AuthMode, values: FormValues): AuthFieldErrors {
  const parsed =
    mode === "register"
      ? RegisterSchema.safeParse(values)
      : LoginSchema.safeParse({
          email: values.email,
          password: values.password,
        });

  if (parsed.success) return {};

  const errors: AuthFieldErrors = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as AuthField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}

export function CredentialsForm({ mode, enabled, next }: CredentialsFormProps) {
  const register = mode === "register";
  const [serverErrorsCleared, setServerErrorsCleared] = useState(false);

  const [state, action, pending] = useActionState(
    async (previous: AuthFormState, formData: FormData) => {
      setServerErrorsCleared(false);
      return register
        ? registerAction(previous, formData)
        : loginAction(previous, formData);
    },
    {},
  );

  const [values, setValues] = useState<FormValues>({
    name: state.name ?? "",
    email: state.email ?? "",
    password: "",
    confirmPassword: "",
  });
  const [touched, setTouched] = useState<Partial<Record<AuthField, boolean>>>(
    {},
  );

  const clientErrors = validateValues(mode, values);
  const isValid = Object.keys(clientErrors).length === 0;
  const serverFieldErrors = serverErrorsCleared ? undefined : state.fieldErrors;

  const getFieldError = (field: AuthField) =>
    (touched[field] ? clientErrors[field] : undefined) ??
    serverFieldErrors?.[field];

  const handleFieldChange = (field: AuthField, nextValue: string) => {
    setServerErrorsCleared(true);
    setValues((prev) => ({ ...prev, [field]: nextValue }));
  };

  const handleFieldBlur = (field: AuthField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    });
    if (!isValid) event.preventDefault();
  };

  return (
    <form noValidate action={action} onSubmit={handleSubmit} className="grid gap-3.5">
      {next && <input type="hidden" name="next" value={next} />}
      <fieldset disabled={!enabled || pending} className="grid min-w-0 gap-3.5">
        {register && (
          <Input
            id="register-name"
            label="ชื่อ"
            name="name"
            placeholder="กรอกชื่อของคุณ"
            autoComplete="name"
            maxLength={100}
            icon={<Icon name="user" />}
            value={values.name}
            onChange={(event) => handleFieldChange("name", event.target.value)}
            onBlur={() => handleFieldBlur("name")}
            error={getFieldError("name")}
            required
          />
        )}
        <Input
          id={register ? "register-email" : "login-email"}
          label="อีเมล"
          name="email"
          type="email"
          placeholder={register ? "กรอกอีเมล" : "กรอกอีเมลของคุณ"}
          autoComplete={register ? "email" : "username"}
          maxLength={254}
          icon={<Icon name="email" />}
          value={values.email}
          onChange={(event) => handleFieldChange("email", event.target.value)}
          onBlur={() => handleFieldBlur("email")}
          error={getFieldError("email")}
          required
        />
        <Input
          id={register ? "register-password" : "login-password"}
          label="รหัสผ่าน"
          name="password"
          type="password"
          placeholder="กรอกรหัสผ่าน"
          autoComplete={register ? "new-password" : "current-password"}
          maxLength={PASSWORD_MAX_LENGTH * 2}
          icon={<Icon name="lock" />}
          value={values.password}
          onChange={(event) =>
            handleFieldChange("password", event.target.value)
          }
          onBlur={() => handleFieldBlur("password")}
          error={getFieldError("password")}
          required
        />
        {register && (
          <Input
            id="register-confirm-password"
            label="ยืนยันรหัสผ่าน"
            name="confirmPassword"
            placeholder="กรอกรหัสผ่านอีกครั้ง"
            type="password"
            autoComplete="new-password"
            maxLength={PASSWORD_MAX_LENGTH * 2}
            icon={<Icon name="lock" />}
            value={values.confirmPassword}
            onChange={(event) =>
              handleFieldChange("confirmPassword", event.target.value)
            }
            onBlur={() => handleFieldBlur("confirmPassword")}
            error={getFieldError("confirmPassword")}
            required
          />
        )}
        <Button
          type="submit"
          disabled={!isValid || pending || !enabled}
          className="mt-2 w-full"
        >
          {pending
            ? register
              ? "กำลังสมัครสมาชิก…"
              : "กำลังเข้าสู่ระบบ…"
            : register
              ? "สมัครสมาชิก"
              : "เข้าสู่ระบบ"}
        </Button>
      </fieldset>
      {state.message && !serverErrorsCleared && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-danger/25 bg-danger/8 px-3.5 py-2.5 text-sm text-danger"
        >
          <Icon name="alert" className="mt-0.5 shrink-0 text-base" />
          <span>{state.message}</span>
        </p>
      )}
    </form>
  );
}
