import localFont from "next/font/local";

export const kanit = localFont({
  src: [
    { path: "./fonts/Kanit-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Kanit-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Kanit-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-kanit",
  display: "swap",
  adjustFontFallback: false,
});
