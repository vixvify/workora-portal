import type { ReactNode } from "react";
import { MainLayout } from "@/shared/components/layout/main-layout";

type PublicLayoutProps = {
  children: ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
  return <MainLayout>{children}</MainLayout>;
}
