"use client";

import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { GoogleSignInFormSchema } from "../auth.schema";
import { Button } from "@/shared/components/ui/button";
import type { AuthMode } from "../auth";
import { startGoogleAction } from "../server/auth.actions";

type GoogleButtonProps = {
  mode: AuthMode;
  enabled: boolean;
  next?: string;
};

export function GoogleButton({ mode, enabled, next }: GoogleButtonProps) {
  const { handleSubmit, formState: { isSubmitting } } = useForm({
    mode: "onTouched",
    resolver: zodResolver(GoogleSignInFormSchema),
    defaultValues: { mode, next },
  });
  return (
    <form noValidate onSubmit={handleSubmit((data) => startGoogleAction(data.mode, data.next))}>
    <Button
      type="submit"
      variant="outline"
      disabled={!enabled || isSubmitting}
      className="w-full gap-2.5 border-line bg-surface text-ink hover:border-brand/40 hover:bg-canvas"
    >
      <Image src="/images/google.webp" alt="" width={18} height={18} />
      {isSubmitting ? "กำลังเชื่อมต่อกับ Google…" : "ดำเนินการต่อด้วย Google"}
    </Button>
    </form>
  );
}
