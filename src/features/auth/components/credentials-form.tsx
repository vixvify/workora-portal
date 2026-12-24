"use client";

import { useActionState, useId } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import type { AuthMode } from "../auth";
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "../auth.constants";
import { loginAction, registerAction } from "../server/auth.actions";

type CredentialsFormProps = {
  mode: AuthMode;
  enabled: boolean;
  next?: string;
};

export function CredentialsForm({ mode, enabled, next }: CredentialsFormProps) {
  const register = mode === "register";
  const [state, action, pending] = useActionState(
    register ? registerAction : loginAction,
    {},
  );
  const passwordHint = useId();

  return (
    <form action={action} className="grid gap-4">
      {next && <input type="hidden" name="next" value={next} />}
      <fieldset disabled={!enabled || pending} className="grid min-w-0 gap-4">
        {register && (
          <Input
            label="ชื่อที่แสดง"
            name="name"
            placeholder="เช่น สมชาย ใจดี"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            defaultValue={state.name}
            required
          />
        )}
        <Input
          label="อีเมล"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete={register ? "email" : "username"}
          maxLength={254}
          defaultValue={state.email}
          required
        />
        <div>
          <Input
            label="รหัสผ่าน"
            name="password"
            type="password"
            placeholder={
              register
                ? `อย่างน้อย ${PASSWORD_MIN_LENGTH} ตัวอักษร`
                : "ระบุรหัสผ่าน"
            }
            autoComplete={register ? "new-password" : "current-password"}
            minLength={register ? PASSWORD_MIN_LENGTH : undefined}
            maxLength={PASSWORD_MAX_LENGTH * 2}
            aria-describedby={register ? passwordHint : undefined}
            required
          />
          {register && (
            <p id={passwordHint} className="mt-1.5 text-xs text-muted">
              ความยาว {PASSWORD_MIN_LENGTH}–{PASSWORD_MAX_LENGTH} ตัวอักษร
            </p>
          )}
        </div>
        {register && (
          <Input
            label="ยืนยันรหัสผ่าน"
            name="confirmPassword"
            placeholder="ระบุรหัสผ่านอีกครั้ง"
            type="password"
            autoComplete="new-password"
            maxLength={PASSWORD_MAX_LENGTH * 2}
            required
          />
        )}
        <Button type="submit" disabled={pending || !enabled} className="mt-1">
          {pending
            ? "กำลังดำเนินการ…"
            : register
              ? "สมัครสมาชิก"
              : "เข้าสู่ระบบ"}
        </Button>
      </fieldset>
      {state.message && (
        <p
          role="alert"
          className="rounded-xl border border-danger/25 bg-danger/8 px-3.5 py-2.5 text-sm text-danger"
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
