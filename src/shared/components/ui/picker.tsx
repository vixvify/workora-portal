"use client";

import ButtonBase from "@mui/material/ButtonBase";
import { useForkRef } from "@mui/material/utils";
import type { PickersActionBarProps } from "@mui/x-date-pickers/PickersActionBar";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { usePickerContext } from "@mui/x-date-pickers/hooks";
import dayjs, { type Dayjs } from "dayjs";
import { createContext, useContext, useId, type Ref } from "react";
import {
  useController,
  type FieldPath,
  type FieldValues,
  type UseControllerProps,
} from "react-hook-form";
import { formatCalendarDate } from "@/shared/lib/format";
import { FormField } from "./form-field";
import { Icon } from "./icon";

type TriggerProps = {
  id: string;
  ref: Ref<HTMLButtonElement>;
  onBlur: () => void;
  error?: string;
  kind: "date" | "time";
  required?: boolean;
};

const TriggerContext = createContext<TriggerProps | null>(null);

function PickerTrigger() {
  const trigger = useContext(TriggerContext);
  const { triggerRef, open, setOpen, value, disabled, name } =
    usePickerContext();
  const ref = useForkRef(triggerRef, trigger?.ref);
  if (!trigger) return null;
  const { id, onBlur, error, kind, required } = trigger;
  const time = kind === "time";
  const text = value
    ? time
      ? value.format("HH:mm") + " น."
      : formatCalendarDate(value.format("YYYY-MM-DD"))
    : time
      ? "เลือกเวลา"
      : "เลือกวันที่";
  return (
    <ButtonBase
      id={id}
      name={name}
      ref={ref}
      type="button"
      className="picker-trigger"
      disabled={disabled}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-invalid={!!error}
      aria-labelledby={id + "-label " + id + "-value"}
      aria-describedby={error ? id + "-error" : undefined}
      onBlur={onBlur}
      onClick={() => setOpen(true)}
    >
      <span id={id + "-value"} className="truncate">
        {text}
        {required && <span className="sr-only"> จำเป็น</span>}
      </span>
      <Icon name={time ? "clock" : "calendar"} className="text-lg text-brand" />
    </ButtonBase>
  );
}

type PickerProps<
  T extends FieldValues,
  N extends FieldPath<T>,
  Output,
> = UseControllerProps<T, N, Output> & {
  label: string;
  kind?: "date" | "time";
  min?: string;
  required?: boolean;
};

export function Picker<
  T extends FieldValues,
  N extends FieldPath<T>,
  Output = T,
>({
  label,
  kind = "date",
  min,
  required,
  disabled,
  ...controller
}: PickerProps<T, N, Output>) {
  const { field, fieldState } = useController(controller);
  const id = useId();
  const time = kind === "time";
  const raw = field.value;
  const error = fieldState.error?.message;
  const actions: PickersActionBarProps["actions"] = required
    ? ["cancel", "accept"]
    : ["clear", "cancel", "accept"];
  const common = {
    value: raw ? dayjs(time ? "2000-01-01T" + raw : raw) : null,
    disabled,
    name: field.name,
    desktopModeMediaQuery: "@media (min-width: 640px) and (pointer: fine)",
    onChange: (value: Dayjs | null) =>
      field.onChange(value?.format(time ? "HH:mm" : "YYYY-MM-DD") ?? ""),
    onClose: field.onBlur,
    slots: { field: PickerTrigger },
    slotProps: {
      actionBar: { actions },
      mobilePaper: {
        sx: {
          m: 1,
          maxWidth: "calc(100vw - 16px)",
          "& .MuiDateCalendar-root": { maxWidth: "100%" },
        },
      },
      desktopPaper: {
        sx: {
          my: 0.75,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 12px 34px #0c352d22",
        },
      },
      popper: { "aria-label": label },
      dialog: { "aria-label": label },
    },
  };
  return (
    <FormField id={id} label={label} error={error} disabled={disabled}>
      <TriggerContext.Provider
        value={{
          id,
          kind,
          error,
          required,
          ref: field.ref,
          onBlur: field.onBlur,
        }}
      >
        {time ? (
          <TimePicker {...common} ampm={false} timeSteps={{ minutes: 1 }} />
        ) : (
          <DatePicker
            {...common}
            minDate={min ? dayjs(min) : undefined}
            closeOnSelect={false}
            dayOfWeekFormatter={(date) => date.format("dd")}
          />
        )}
      </TriggerContext.Provider>
    </FormField>
  );
}
