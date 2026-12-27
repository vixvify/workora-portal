"use client";

import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import { useId, type ReactNode } from "react";
import { Button } from "@/shared/components/ui/button";

type ConfirmModalProps = {
  open: boolean;
  busy?: boolean;
  busyLabel?: string;
  tone?: "primary" | "danger";
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmModal({
  open,
  busy = false,
  busyLabel = "กำลังดำเนินการ…",
  tone = "primary",
  title,
  description,
  confirmLabel,
  cancelLabel = "ยกเลิก",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onCancel}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      fullWidth
      maxWidth="xs"
      slotProps={{ paper: { className: "m-4 w-[calc(100%-2rem)] max-w-md" } }}
    >
      <DialogTitle id={titleId} className="pb-2 text-lg font-semibold">
        {title}
      </DialogTitle>
      <DialogContent
        id={descriptionId}
        className="wrap-anywhere text-sm leading-relaxed text-muted"
      >
        {description}
      </DialogContent>
      <DialogActions className="mx-6 flex-wrap gap-2 border-t border-line px-0 py-4">
        <Button
          variant="outline"
          size="small"
          onClick={onCancel}
          disabled={busy}
        >
          {cancelLabel}
        </Button>
        <Button
          variant={tone === "danger" ? "danger" : "primary"}
          size="small"
          onClick={onConfirm}
          disabled={busy}
          className="gap-2"
        >
          {busy ? (
            <>
              <CircularProgress size={15} color="inherit" aria-hidden="true" />
              <span role="status">{busyLabel}</span>
            </>
          ) : (
            confirmLabel
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
