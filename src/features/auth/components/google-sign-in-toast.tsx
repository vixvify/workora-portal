"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { AUTH_NOTICES } from "../auth.constants";
import { GOOGLE_NOTICE_PARAM } from "../auth.routes";
import { GoogleSignInNoticeSchema } from "../auth.schema";

export function GoogleSignInToast() {
  const result = useSearchParams().get(GOOGLE_NOTICE_PARAM);

  useEffect(() => {
    const notice = GoogleSignInNoticeSchema.safeParse(result).data;
    if (!notice) return;

    const url = new URL(window.location.href);
    if (url.searchParams.get(GOOGLE_NOTICE_PARAM) !== notice) return;

    if (notice === "success") toast.success(AUTH_NOTICES["logged-in"]);
    else toast.error(AUTH_NOTICES["google-failed"]);

    url.searchParams.delete(GOOGLE_NOTICE_PARAM);
    window.history.replaceState(null, "", url);
  }, [result]);

  return null;
}
