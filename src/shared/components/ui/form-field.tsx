"use client";

import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  disabled?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

export function FormField({
  id,
  label,
  disabled,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <FormControl
      fullWidth
      size="small"
      error={!!error}
      disabled={disabled}
      className={`workora-field ${className ?? ""}`}
    >
      <FormLabel id={id + "-label"} htmlFor={id}>
        {label}
      </FormLabel>
      {children}
      {error && (
        <FormHelperText id={id + "-error"} role="alert">
          {error}
        </FormHelperText>
      )}
    </FormControl>
  );
}
