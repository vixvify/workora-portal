"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: "#282846", dark: "#1b1b32", contrastText: "#ffffff" },
    secondary: { main: "#e8edaa", dark: "#d3db7d", contrastText: "#282846" },
    background: { default: "#f7f6f0", paper: "#fffefa" },
    text: { primary: "#242435", secondary: "#60606e" },
    divider: "#dddcd3",
    success: { main: "#2f6b4a" },
    error: { main: "#b43c32", contrastText: "#ffffff" },
  },
  typography: {
    fontFamily: "var(--workora-font)",
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 5 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 4,
          minHeight: 44,
          paddingInline: 18,
          lineHeight: 1.4,
          "&.Mui-focusVisible, &:focus-visible": {
            outline: "2px solid var(--mui-palette-primary-main)",
            outlineOffset: 2,
            boxShadow: "0 0 0 2px var(--mui-palette-background-paper)",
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
