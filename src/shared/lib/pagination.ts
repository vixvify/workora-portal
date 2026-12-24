import { z } from "zod";
import type { PaginationMeta } from "@/shared/types/response";

export const PageNumberSchema = z.string().regex(/^\d+$/).transform(Number)
  .pipe(z.number().int().min(1).max(100000));

export function getPaginationDisplay(pagination: PaginationMeta) {
  return {
    page: pagination.page,
    totalItems: pagination.totalItems,
    totalPages: Math.max(1, pagination.totalPages),
    showPagination: pagination.totalItems > 0,
  };
}

export function pageHref(basePath: string, page: number, query?: Record<string, string>) {
  const params = new URLSearchParams(query);
  params.set("page", String(page));
  return `${basePath}?${params}`;
}
