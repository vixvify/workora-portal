import type { Metadata } from "next";
import { authService } from "@/container";
import { AuthPageQuerySchema } from "@/features/auth/auth.schema";
import { AuthPage } from "@/features/auth/components/auth-page";
import { authConfig } from "@/features/auth/server/auth.config";
import type { SearchParams } from "@/shared/types/search-params";

export const metadata: Metadata = { title: "สมัครสมาชิก" };

type RegisterPageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  const { next, auth: notice } = AuthPageQuerySchema.parse(await searchParams);
  return (
    <AuthPage
      mode="register"
      next={next}
      notice={notice}
      credentialsEnabled={Boolean(authService)}
      googleEnabled={Boolean(authService && authConfig.googleRedirectUri)}
    />
  );
}
