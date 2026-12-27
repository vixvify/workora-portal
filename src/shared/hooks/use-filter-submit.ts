"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function useFilterSubmit(path: string) {
  const router = useRouter();
  const [pending, start] = useTransition();

  function submit(filters: Record<string, string | number | undefined>) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== "") query.set(key, String(value));
    }
    start(() => router.push(query.size ? path + "?" + query : path));
  }

  return { submit, pending };
}
