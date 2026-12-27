"use client";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import { useId, type ReactNode } from "react";
import { Icon } from "./icon";

export function Disclosure({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <Accordion
      disableGutters
      elevation={0}
      className="surface-panel overflow-hidden before:hidden"
      sx={{ "&.Mui-expanded": { borderColor: "#a6cbb9" } }}
    >
      <AccordionSummary
        id={id}
        aria-controls={id + "-content"}
        className="min-h-16 gap-3 px-5 text-lg font-medium text-ink hover:text-brand"
        expandIcon={
          <Icon
            name="chevron"
            className="rotate-90 rounded-full bg-wash p-1.5 text-[2rem] text-brand"
          />
        }
      >
        {title}
      </AccordionSummary>
      <AccordionDetails className="px-5 pb-5 pt-0 text-base leading-relaxed text-muted">
        {children}
      </AccordionDetails>
    </Accordion>
  );
}
