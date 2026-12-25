import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { kanit } from "@/shared/theme/fonts";
import { WorkoraThemeProvider } from "@/shared/theme/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Workora | พื้นที่ทำงานร่วมกัน", template: "%s | Workora" },
  description: "ค้นหาโต๊ะทำงาน ห้องประชุม และห้องส่วนตัวในสาขา Workora",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="th" className={`${kanit.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <WorkoraThemeProvider>
            <Toaster
              position="top-center"
              containerAriaLabel="การแจ้งเตือน"
              closeButton
              toastOptions={{
                closeButtonAriaLabel: "ปิดการแจ้งเตือน",
                style: {
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-line)",
                  color: "var(--color-ink)",
                  fontFamily: "var(--workora-font)",
                },
              }}
            />
            {children}
          </WorkoraThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
