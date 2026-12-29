"use client";

import {
  useFormContext,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

export function useAdminField<T extends FieldValues>() {
  const { control, register, getFieldState, formState } = useFormContext<T>();
  const field = (name: FieldPath<T>) => ({
    ...register(name),
    error: getFieldState(name, formState).error?.message,
  });
  return { field, control };
}
