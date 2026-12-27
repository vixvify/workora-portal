"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: "#105744", dark: "#0c352d", contrastText: "#ffffff" },
    secondary: { main: "#D7F782", dark: "#c1e958", contrastText: "#102F26" },
    background: { default: "#fafbf8", paper: "#ffffff" },
    text: { primary: "#152d27", secondary: "#586b65" },
    divider: "#dfe6e1",
    success: { main: "#2f6b4a" },
    error: { main: "#b43c32", contrastText: "#ffffff" },
  },
  typography: {
    fontFamily: "var(--workora-font)",
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          minHeight: 44,
          paddingInline: 22,
          fontSize: "0.96rem",
          transition: "background-color .2s, color .2s, border-color .2s",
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
          minHeight: 39,
          paddingInline: 16,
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
