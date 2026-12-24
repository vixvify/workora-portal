"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: "#214034", dark: "#152921", contrastText: "#ffffff" },
    secondary: { main: "#e8bf88", dark: "#d6a76a", contrastText: "#1c2620" },
    background: { default: "#f7f6f1", paper: "#ffffff" },
    text: { primary: "#1c2620", secondary: "#5b6961" },
    divider: "#e2e5dc",
    success: { main: "#2f6b4a" },
    error: { main: "#b43c32", contrastText: "#ffffff" },
  },
  typography: {
    fontFamily: "var(--workora-font)",
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 10,
          minHeight: 42,
          paddingInline: 18,
          lineHeight: 1.4,
          "&.Mui-focusVisible": {
            outline: "2px solid var(--mui-palette-primary-main)",
            outlineOffset: 2,
          },
          "&.MuiButton-colorSecondary.Mui-focusVisible": {
            outlineColor: "var(--mui-palette-secondary-main)",
          },
        },
        sizeSmall: {
          minHeight: 36,
          paddingInline: 14,
          fontSize: "0.875rem",
        },
      },
    },
  },
});

export function WorkoraThemeProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
