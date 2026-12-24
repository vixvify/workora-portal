import type { ComponentPropsWithoutRef } from "react";

type FieldProps = {
  label: string;
};

type InputProps = FieldProps & ComponentPropsWithoutRef<"input">;
type SelectProps = FieldProps & ComponentPropsWithoutRef<"select">;

export function Input({ label, className, ...props }: InputProps) {
  return (
    <label className="field-label">
      {label}
      <input className={`field-control ${className ?? ""}`} {...props} />
    </label>
  );
}

export function Select({ label, className, ...props }: SelectProps) {
  return (
    <label className="field-label">
      {label}
      <span className="select-control">
        <select className={`field-control ${className ?? ""}`} {...props} />
      </span>
    </label>
  );
}
