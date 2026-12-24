"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: "#254237", dark: "#172d25", contrastText: "#ffffff" },
    secondary: { main: "#eac18c", contrastText: "#202b25" },
    background: { default: "#f8f7f2", paper: "#ffffff" },
    text: { primary: "#202b25", secondary: "#526159" },
    divider: "#dce0d6",
    success: { main: "#346548" },
  },
  typography: {
    fontFamily: "var(--workora-font)",
    button: { textTransform: "none", fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 8,
          minHeight: 44,
          paddingInline: 16,
          lineHeight: 1.4,
          "&.Mui-focusVisible, &:focus-visible": {
            outline: "2px solid var(--mui-palette-primary-main)",
            outlineOffset: 2,
            boxShadow: "0 0 0 2px var(--mui-palette-background-paper)",
          },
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
