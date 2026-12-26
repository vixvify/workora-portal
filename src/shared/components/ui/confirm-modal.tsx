"use client";

import CircularProgress from "@mui/material/CircularProgress";
import Modal from "@mui/material/Modal";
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
    <Modal
      open={open}
      onClose={busy ? undefined : onCancel}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="max-h-[calc(100dvh-2rem)] w-full max-w-md space-y-5 overflow-y-auto wrap-anywhere rounded-2xl border border-line bg-surface p-6 text-ink shadow-2xl outline-none"
      >
        <div className="space-y-2">
          <h2 id={titleId} className="text-lg font-bold tracking-tight text-ink">
            {title}
          </h2>
          <div id={descriptionId} className="text-sm leading-relaxed text-muted">
            {description}
          </div>
        </div>
        <div className="flex flex-wrap justify-end gap-2.5 border-t border-line pt-4">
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
        </div>
      </div>
    </Modal>
  );
}
