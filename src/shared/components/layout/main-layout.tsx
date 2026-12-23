import type { ReactNode } from "react";
import { authService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { Footer } from "@/shared/components/layout/footer";
import { Navbar } from "@/shared/components/layout/navbar";

type MainLayoutProps = {
  children: ReactNode;
};

async function getUserName() {
  if (!authService) return undefined;
  const token = await readAuthToken();
  if (!token) return undefined;

  try {
    return (await authService.getSessionUser(token))?.name;
  } catch {
    return undefined;
  }
}

export async function MainLayout({ children }: MainLayoutProps) {
  const userName = await getUserName();
  return (
    <>
      <a href="#main-content" className="skip-link">
        ข้ามไปยังเนื้อหา
      </a>
      <Navbar userName={userName} />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
