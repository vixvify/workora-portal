import type { ComponentPropsWithoutRef } from "react";

type ContentContainerProps = ComponentPropsWithoutRef<"div"> & {
  contentWidth?: "narrow" | "wide" | "full";
};

const widthClasses = {
  narrow: "max-w-4xl",
  wide: "max-w-[85rem]",
  full: "max-w-none",
} as const;

export function ContentContainer({
  contentWidth = "wide",
  className,
  ...props
}: ContentContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-7 lg:px-10 ${widthClasses[contentWidth]} ${className ?? ""}`}
      {...props}
    />
  );
}
