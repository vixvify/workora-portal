"use client";

import Image from "next/image";
import { useFormStatus } from "react-dom";
import { Button } from "@/shared/components/ui/button";
import type { AuthMode } from "../auth";
import { startGoogleAction } from "../server/auth.actions";

type GoogleButtonProps = {
  mode: AuthMode;
  enabled: boolean;
  next?: string;
};

function GoogleSubmit({ enabled }: Pick<GoogleButtonProps, "enabled">) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="outline"
      disabled={!enabled || pending}
      className="w-full gap-2.5 border-line bg-surface text-ink hover:border-brand/40 hover:bg-canvas"
    >
      <Image src="/images/google.webp" alt="" width={18} height={18} />
      {pending ? "กำลังเชื่อมต่อกับ Google…" : "ดำเนินการต่อด้วย Google"}
    </Button>
  );
}

export function GoogleButton({ mode, enabled, next }: GoogleButtonProps) {
  return (
    <form action={startGoogleAction.bind(null, mode)}>
      {next && <input type="hidden" name="next" value={next} />}
      <GoogleSubmit enabled={enabled} />
    </form>
  );
}
