"use client";
import { unstable_rethrow } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Input } from "@/shared/components/ui/input";
import type { AuthField, AuthMode } from "../auth";
import {
  AUTH_MESSAGES,
  AUTH_NOTICES,
  PASSWORD_MAX_LENGTH,
} from "../auth.constants";
import { LoginSchema, RegisterSchema } from "../auth.schema";
import { loginAction, registerAction } from "../server/auth.actions";

type CredentialsFormProps = {
  mode: AuthMode;
  enabled: boolean;
  next?: string;
};

export function CredentialsForm({ mode, enabled, next }: CredentialsFormProps) {
  const router = useRouter();
  const isRegister = mode === "register";
  const schema = isRegister ? RegisterSchema : LoginSchema;
  const { register, handleSubmit, setError, getFieldState, formState } =
    useForm({
      resolver: zodResolver(schema),
      mode: "onTouched",
      defaultValues: isRegister
        ? { name: "", email: "", password: "", confirmPassword: "" }
        : { email: "", password: "" },
    });
  const { errors, isSubmitting, isValid } = formState;

  const onSubmit = handleSubmit(async (input) => {
    try {
      const submit = isRegister ? registerAction : loginAction;
      const result = await submit(input, next);
      if (result.redirectTo) {
        toast.success(AUTH_NOTICES[isRegister ? "registered" : "logged-in"]);
        router.replace(result.redirectTo);
        router.refresh();
        return;
      }
      for (const [name, message] of Object.entries(result.fieldErrors ?? {})) {
        setError(name as AuthField, { type: "server", message });
      }
      toast.error(result.message ?? Object.values(result.fieldErrors ?? {})[0]);
    } catch (error) {
      unstable_rethrow(error);
      toast.error(
        isRegister
          ? AUTH_MESSAGES.submit.registerFailed
          : AUTH_MESSAGES.submit.loginFailed,
      );
    }
  });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-3.5">
      <fieldset
        disabled={!enabled || isSubmitting}
        className="grid min-w-0 gap-3.5"
      >
        {isRegister && (
          <Input
            id="register-name"
            label="ชื่อ"
            {...register("name", {
              deps: formState.touchedFields.password ? "password" : undefined,
            })}
            placeholder="กรอกชื่อของคุณ"
            autoComplete="name"
            maxLength={100}
            icon={<Icon name="user" />}
            error={getFieldState("name", formState).error?.message}
            required
          />
        )}
        <Input
          id={isRegister ? "register-email" : "login-email"}
          label="อีเมล"
          {...register("email", {
            deps:
              isRegister && formState.touchedFields.password
                ? "password"
                : undefined,
          })}
          type="email"
          placeholder={isRegister ? "กรอกอีเมล" : "กรอกอีเมลของคุณ"}
          autoComplete={isRegister ? "email" : "username"}
          maxLength={254}
          icon={<Icon name="email" />}
          error={errors.email?.message}
          required
        />
        <Input
          id={isRegister ? "register-password" : "login-password"}
          label="รหัสผ่าน"
          {...register("password", {
            deps:
              isRegister &&
              getFieldState("confirmPassword", formState).isTouched
                ? "confirmPassword"
                : undefined,
          })}
          type="password"
          placeholder="กรอกรหัสผ่าน"
          autoComplete={isRegister ? "new-password" : "current-password"}
          maxLength={PASSWORD_MAX_LENGTH * 2}
          icon={<Icon name="lock" />}
          error={errors.password?.message}
          required
        />
        {isRegister && (
          <Input
            id="register-confirm-password"
            label="ยืนยันรหัสผ่าน"
            {...register("confirmPassword")}
            placeholder="กรอกรหัสผ่านอีกครั้ง"
            type="password"
            autoComplete="new-password"
            maxLength={PASSWORD_MAX_LENGTH * 2}
            icon={<Icon name="lock" />}
            error={getFieldState("confirmPassword", formState).error?.message}
            required
          />
        )}
        <Button
          type="submit"
          disabled={!isValid || isSubmitting || !enabled}
          className="mt-2 w-full"
        >
          {isSubmitting
            ? isRegister
              ? "กำลังสมัครสมาชิก…"
              : "กำลังเข้าสู่ระบบ…"
            : isRegister
              ? "สมัครสมาชิก"
              : "เข้าสู่ระบบ"}
        </Button>
      </fieldset>
    </form>
  );
}
