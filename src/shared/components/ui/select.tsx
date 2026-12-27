"use client";

import MuiSelect from "@mui/material/Select";
import { useId, type ReactNode } from "react";
import {
  useController,
  type FieldPath,
  type FieldValues,
  type UseControllerProps,
} from "react-hook-form";
import { FormField } from "./form-field";

type SelectProps<
  T extends FieldValues,
  N extends FieldPath<T>,
  Output,
> = UseControllerProps<T, N, Output> & {
  label: string;
  required?: boolean;
  children: ReactNode;
  onValueChange?: () => void;
};

export function Select<
  T extends FieldValues,
  N extends FieldPath<T>,
  Output = T,
>({
  label,
  disabled,
  required,
  children,
  onValueChange,
  ...controller
}: SelectProps<T, N, Output>) {
  const id = useId();
  const { field, fieldState } = useController(controller);
  const error = fieldState.error?.message;
  return (
    <FormField id={id} label={label} error={error} disabled={disabled}>
      <MuiSelect
        id={id}
        labelId={id + "-label"}
        aria-describedby={error ? id + "-error" : undefined}
        name={field.name}
        inputRef={field.ref}
        value={field.value ?? ""}
        displayEmpty
        required={required}
        onChange={(event) => {
          field.onChange(String(event.target.value));
          onValueChange?.();
        }}
        onBlur={field.onBlur}
        onClose={field.onBlur}
        MenuProps={{
          variant: "menu",
          slotProps: {
            paper: { sx: { mt: 0.75, maxHeight: 320, minWidth: 160 } },
          },
        }}
      >
        {children}
      </MuiSelect>
    </FormField>
  );
}
