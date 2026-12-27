"use client";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { thTH } from "@mui/x-date-pickers/locales";
import dayjs from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";
import "dayjs/locale/th";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

dayjs.extend(buddhistEra);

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
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          lineHeight: "20px",
          fontWeight: 600,
          color: "#152d27",
          "&.Mui-disabled": { color: "#586b65" },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: { margin: 0, lineHeight: 1.45, fontSize: "0.8rem" },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#fff",
          minHeight: 46,
          borderRadius: 12,
          fontSize: "1rem",
          "&.Mui-disabled": { backgroundColor: "#f4f7f4" },
          "&.Mui-disabled .MuiInputBase-input": {
            WebkitTextFillColor: "#586b65",
          },
          "&.Mui-focused": { boxShadow: "0 0 0 3px #10574413" },
          "&.Mui-error.Mui-focused": { boxShadow: "0 0 0 3px #b43c3214" },
          "&:hover:not(.Mui-disabled,.Mui-error,.Mui-focused) .MuiOutlinedInput-notchedOutline":
            { borderColor: "#77a08e" },
        },
        notchedOutline: { borderColor: "#cad7d0" },
        input: {
          "&:focus-visible": { outline: "none" },
          "&::placeholder": { color: "#65766f", opacity: 1 },
        },
      },
    },
    MuiMenu: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        paper: {
          borderRadius: 16,
          border: "1px solid #dfe6e1",
          boxShadow: "0 12px 34px #0c352d22",
        },
        list: { padding: 6 },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          minHeight: 42,
          borderRadius: 10,
          paddingInline: 14,
          fontSize: "0.96rem",
          color: "#152d27",
          "&:hover": { backgroundColor: "#f2f7f3" },
          "&.Mui-selected": {
            backgroundColor: "#e4f2e8",
            color: "#105744",
            fontWeight: 600,
          },
          "&.Mui-disabled": { color: "#586b65", opacity: 1 },
        },
      },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: 22 } },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: "#dfe6e1", fontSize: "0.93rem" },
        head: { backgroundColor: "#eff4ef", fontWeight: 600, color: "#105744" },
      },
    },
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
  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale="th"
        dateFormats={{ year: "BBBB" }}
        localeText={
          thTH.components.MuiLocalizationProvider.defaultProps.localeText
        }
      >
        {children}
      </LocalizationProvider>
    </ThemeProvider>
  );
}
