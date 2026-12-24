import Link from "next/link";
import { AppRoutes } from "@/shared/routes/routes";
import type { AuthMode, AuthNotice } from "../auth";
import { AUTH_NOTICES } from "../auth.constants";
import { AuthRoutes } from "../auth.routes";
import { CredentialsForm } from "./credentials-form";
import { GoogleButton } from "./google-button";

type AuthPageProps = {
  mode: AuthMode;
  notice?: AuthNotice;
  credentialsEnabled: boolean;
  googleEnabled: boolean;
  next?: string;
};

export function AuthPage({
  mode,
  notice,
  credentialsEnabled,
  googleEnabled,
  next,
}: AuthPageProps) {
  const register = mode === "register";

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
        {register ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {register
          ? "สร้างบัญชี Workora ด้วยอีเมลหรือ Google"
          : "เข้าสู่บัญชี Workora ของคุณ"}
      </p>

      {notice && (
        <p
          role={notice === "registered" ? "status" : "alert"}
          className="mt-4 rounded-lg border border-line bg-canvas p-3 text-sm"
        >
          {AUTH_NOTICES[notice]}
        </p>
      )}
      {!credentialsEnabled && (
        <p className="mt-4 rounded-lg bg-canvas p-3 text-sm text-muted">
          ระบบบัญชียังไม่เปิดใช้งาน
        </p>
      )}

      <div className="mt-5">
        <GoogleButton mode={mode} enabled={googleEnabled} next={next} />
        {credentialsEnabled && !googleEnabled && (
          <p className="mt-2 text-xs text-muted">
            ยังไม่เปิดใช้งานการเข้าสู่ระบบด้วย Google
          </p>
        )}
      </div>
      <div className="my-4 flex items-center gap-3 text-xs text-muted">
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        หรือใช้อีเมล
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <CredentialsForm mode={mode} enabled={credentialsEnabled} next={next} />

      <p className="mt-5 border-t border-line pt-4 text-center text-sm text-muted">
        {register ? "มีบัญชีแล้ว?" : "ยังไม่มีบัญชี?"}{" "}
        <Link
          href={
            register
              ? next
                ? AppRoutes.loginFor(next)
                : AppRoutes.login
              : AuthRoutes.registerFor(next)
          }
          className="font-semibold text-brand underline underline-offset-4"
        >
          {register ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}
        </Link>
      </p>
    </>
  );
}
