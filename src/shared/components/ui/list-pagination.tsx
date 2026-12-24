"use client";

import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import Link from "next/link";
import { formatNumber } from "@/shared/lib/format";
import { getPaginationDisplay, pageHref } from "@/shared/lib/pagination";
import type { PaginationMeta } from "@/shared/types/response";

type ListPaginationProps = {
  pagination: PaginationMeta;
  itemLabel: string;
  basePath: string;
  query?: Record<string, string>;
};

export function ListPagination({
  pagination,
  itemLabel,
  basePath,
  query,
}: ListPaginationProps) {
  const { page, totalItems, totalPages, showPagination } = getPaginationDisplay(pagination);
  if (!showPagination) return null;

  return (
    <div className="flex flex-col gap-3 border-t border-line pt-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        หน้า {formatNumber(page)} จาก {formatNumber(totalPages)} ·
        ทั้งหมด {formatNumber(totalItems)} {itemLabel}
      </p>
      {totalPages > 1 && (
        <Pagination
          count={totalPages}
          page={page}
          shape="rounded"
          aria-label={`หน้ารายการ${itemLabel}`}
          renderItem={(item) =>
            item.page !== null ? (
              <PaginationItem
                component={Link}
                href={pageHref(basePath, item.page, query)}
                {...item}
              />
            ) : (
              <PaginationItem {...item} />
            )
          }
          getItemAriaLabel={(type, pageNumber, selected) => {
            if (type === "page")
              return `${selected ? "หน้าปัจจุบัน" : "ไปหน้า"} ${pageNumber}`;
            if (type === "first") return "หน้าแรก";
            if (type === "last") return "หน้าสุดท้าย";
            if (type === "next") return "หน้าถัดไป";
            if (type === "previous") return "หน้าก่อนหน้า";
            return "มีหน้าเพิ่มเติม";
          }}
          sx={{
            "& .MuiPaginationItem-root": {
              fontFamily: "var(--workora-font)",
              color: "var(--color-ink)",
              borderColor: "var(--color-line)",
              "&.Mui-selected": {
                backgroundColor: "var(--color-brand)",
                color: "#fff",
                "&:hover": {
                  backgroundColor: "var(--color-brand-deep)",
                },
              },
              "&.Mui-focusVisible": {
                outline: "2px solid var(--color-brand)",
                outlineOffset: "2px",
              },
            },
          }}
        />
      )}
    </div>
  );
}
