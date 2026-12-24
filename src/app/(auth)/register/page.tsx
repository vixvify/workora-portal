import type { Metadata } from "next";
import { authService } from "@/container";
import {
  AuthNoticeSchema,
  getAuthDestination,
} from "@/features/auth/auth.schema";
import { AuthPage } from "@/features/auth/components/auth-page";
import { authConfig } from "@/features/auth/server/auth.config";
import { firstSearchParam } from "@/shared/lib/validation";
import type { SearchParams } from "@/shared/types/search-params";

export const metadata: Metadata = { title: "สมัครสมาชิก" };

type RegisterPageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  const params = await searchParams;
  return (
    <AuthPage
      mode="register"
      next={getAuthDestination(firstSearchParam(params.next))}
      notice={AuthNoticeSchema.safeParse(firstSearchParam(params.auth)).data}
      credentialsEnabled={Boolean(authService)}
      googleEnabled={Boolean(authService && authConfig.googleRedirectUri)}
    />
  );
}
