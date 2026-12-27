"use client";

import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import OutlinedInput from "@mui/material/OutlinedInput";
import {
  useId,
  useState,
  type ComponentPropsWithRef,
  type ReactNode,
} from "react";
import { FormField } from "./form-field";
import { Icon } from "./icon";

type FieldProps = { label: string; error?: string };
type InputProps = FieldProps & {
  icon?: ReactNode;
} & ComponentPropsWithRef<"input">;
type TextareaProps = FieldProps & ComponentPropsWithRef<"textarea">;

export function Input({
  label,
  error,
  id,
  ref,
  disabled,
  required,
  icon,
  type,
  className,
  defaultValue,
  name,
  ...props
}: InputProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return (
    <FormField
      id={inputId}
      label={label}
      error={error}
      disabled={disabled}
      className={className}
    >
      <OutlinedInput
        id={inputId}
        name={name}
        inputRef={ref}
        required={required}
        defaultValue={defaultValue}
        type={password && visible ? "text" : type}
        aria-describedby={error ? inputId + "-error" : undefined}
        inputProps={props}
        startAdornment={
          icon ? (
            <InputAdornment position="start">{icon}</InputAdornment>
          ) : undefined
        }
        endAdornment={
          password ? (
            <InputAdornment position="end">
              <IconButton
                type="button"
                edge="end"
                size="small"
                aria-label={visible ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
                aria-pressed={visible}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setVisible((value) => !value)}
              >
                <Icon name={visible ? "eyeOff" : "eye"} />
              </IconButton>
            </InputAdornment>
          ) : undefined
        }
      />
    </FormField>
  );
}

export function Textarea({
  label,
  error,
  id,
  ref,
  disabled,
  required,
  className,
  defaultValue,
  name,
  rows = 3,
  ...props
}: TextareaProps) {
  const generated = useId();
  const inputId = id ?? generated;
  return (
    <FormField
      id={inputId}
      label={label}
      error={error}
      disabled={disabled}
      className={className}
    >
      <OutlinedInput
        id={inputId}
        name={name}
        inputRef={ref}
        required={required}
        multiline
        rows={rows}
        defaultValue={defaultValue}
        aria-describedby={error ? inputId + "-error" : undefined}
        inputProps={props}
      />
    </FormField>
  );
}
