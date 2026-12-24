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
  const isSuccessNotice = notice === "registered";

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
        {register ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
      </h1>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">
        {register
          ? "สร้างบัญชี Workora เพื่อจองพื้นที่และจัดการรายการของคุณ"
          : "เข้าสู่บัญชี Workora เพื่อดูและจัดการการจอง"}
      </p>

      {notice && (
        <p
          role={isSuccessNotice ? "status" : "alert"}
          className={`mt-4 rounded-xl border px-3.5 py-2.5 text-sm ${
            isSuccessNotice
              ? "border-success/25 bg-success/10 text-success"
              : "border-danger/25 bg-danger/8 text-danger"
          }`}
        >
          {AUTH_NOTICES[notice]}
        </p>
      )}
      {!credentialsEnabled && (
        <p className="mt-4 rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-muted">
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
      <div className="my-5 flex items-center gap-3 text-xs text-muted">
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        หรือใช้อีเมล
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <CredentialsForm mode={mode} enabled={credentialsEnabled} next={next} />

      <p className="mt-6 border-t border-line pt-4 text-center text-sm text-muted">
        {register ? "มีบัญชีอยู่แล้ว?" : "ยังไม่มีบัญชี?"}{" "}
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
