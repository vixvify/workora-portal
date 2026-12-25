import { Suspense, type ReactNode } from "react";
import { GoogleSignInToast } from "@/features/auth/components/google-sign-in-toast";
import { MainLayout } from "@/shared/components/layout/main-layout";

type PublicLayoutProps = {
  children: ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <MainLayout>
      {children}
      <Suspense>
        <GoogleSignInToast />
      </Suspense>
    </MainLayout>
  );
}
