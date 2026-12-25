import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { GoogleSignInToast } from "@/features/auth/components/google-sign-in-toast";
import { AuthLayout } from "@/features/auth/components/auth-layout";

export const metadata: Metadata = { robots: { index: false, follow: false } };

type AuthRouteLayoutProps = {
  children: ReactNode;
};

export default function AuthRouteLayout({ children }: AuthRouteLayoutProps) {
  return (
    <AuthLayout>
      {children}
      <Suspense>
        <GoogleSignInToast />
      </Suspense>
    </AuthLayout>
  );
}
