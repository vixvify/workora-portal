"use client";

import {
  useId,
  useState,
  type ComponentPropsWithRef,
  type ReactNode,
} from "react";
import { Icon } from "@/shared/components/ui/icon";

type FieldProps = {
  label: string;
  error?: string;
  icon?: ReactNode;
};

type InputProps = FieldProps & ComponentPropsWithRef<"input">;
type TextareaProps = Omit<FieldProps, "icon"> & ComponentPropsWithRef<"textarea">;

export function Textarea({ label, error, id, className, ...props }: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <div className={`field-label ${className ?? ""}`}>
      <label htmlFor={fieldId}>{label}</label>
      <textarea {...props} id={fieldId} rows={props.rows ?? 3} aria-invalid={Boolean(error)}
        aria-describedby={error ? fieldId + "-error" : undefined} className="field-control h-auto py-2" />
      {error && <p role="alert" id={fieldId + "-error"} className="text-xs font-medium text-danger">{error}</p>}
    </div>
  );
}

type SelectProps = Omit<FieldProps, "icon"> &
  ComponentPropsWithRef<"select">;

export function Input({
  id,
  label,
  error,
  icon,
  type,
  className,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = type === "password";
  const describedBy =
    [ariaDescribedBy, error ? errorId : undefined].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="grid min-w-0 gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-sm leading-5 font-semibold text-ink"
      >
        {label}
      </label>
      <div className="relative min-w-0">
        {icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-base text-muted"
          >
            {icon}
          </span>
        )}
        <input
          {...props}
          id={fieldId}
          type={isPassword && passwordVisible ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`field-control ${icon ? "pl-10" : ""} ${isPassword ? "pr-10" : ""} ${className ?? ""}`}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={passwordVisible ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
            aria-pressed={passwordVisible}
            onClick={() => setPasswordVisible((visible) => !visible)}
            onMouseDown={(event) => event.preventDefault()}
            className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-base text-muted transition-colors hover:text-brand"
          >
            <Icon name={passwordVisible ? "eyeOff" : "eye"} />
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function Select({
  id,
  label,
  error,
  className,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const describedBy =
    [ariaDescribedBy, error ? errorId : undefined].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="grid min-w-0 gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-sm leading-5 font-semibold text-ink"
      >
        {label}
      </label>
      <span className="select-control">
        <select
          {...props}
          id={fieldId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`field-control ${className ?? ""}`}
        />
      </span>
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
