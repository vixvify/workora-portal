"use client";

import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { useId, useRef, type Ref } from "react";
import { FormField } from "./form-field";
import { Icon } from "./icon";

type ImageInputProps = {
  name: string;
  label: string;
  accept: string;
  value?: File;
  error?: string;
  ref: Ref<HTMLButtonElement>;
  onBlur: () => void;
  onChange: (value: File | undefined) => void;
};

export function ImageInput({
  label,
  name,
  accept,
  value,
  ref,
  error,
  onChange,
  onBlur,
}: ImageInputProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  return (
    <FormField id={id} label={label} error={error}>
      <div className="flex min-w-0 items-center gap-3 rounded-xl border border-dashed border-line bg-canvas p-3">
        <Button
          ref={ref}
          id={id}
          type="button"
          variant="outlined"
          size="small"
          className="shrink-0 gap-2"
          aria-describedby={error ? id + "-error" : undefined}
          onClick={() => input.current?.click()}
          onBlur={onBlur}
        >
          <Icon name="plus" />
          เลือกรูป
        </Button>
        <input
          hidden
          type="file"
          ref={input}
          name={name}
          accept={accept}
          onChange={(event) => onChange(event.target.files?.[0])}
        />
        <span className="min-w-0 flex-1 truncate text-sm text-muted">
          {value?.name ?? "ยังไม่ได้เลือกรูป"}
        </span>
        {value && (
          <IconButton
            aria-label="ล้างรูปที่เลือก"
            onClick={() => {
              if (input.current) input.current.value = "";
              onChange(undefined);
            }}
          >
            <Icon name="plus" className="rotate-45" />
          </IconButton>
        )}
      </div>
    </FormField>
  );
}
