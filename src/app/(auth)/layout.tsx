import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthLayout } from "@/features/auth/components/auth-layout";

export const metadata: Metadata = { robots: { index: false, follow: false } };

type AuthRouteLayoutProps = {
  children: ReactNode;
};

export default function AuthRouteLayout({ children }: AuthRouteLayoutProps) {
  return <AuthLayout>{children}</AuthLayout>;
}
