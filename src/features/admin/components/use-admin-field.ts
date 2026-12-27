"use client";

import {
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from "react-hook-form";

export function useAdminField<T extends FieldValues>() {
  const { register, getFieldState, formState } = useFormContext<T>();
  return (name: FieldPath<T>, options?: RegisterOptions<T>) => ({
    ...register(name, options),
    error: getFieldState(name, formState).error?.message,
  });
}
