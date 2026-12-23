import type { ComponentPropsWithoutRef } from "react";

type ContentContainerProps = ComponentPropsWithoutRef<"div"> & {
  contentWidth?: "narrow" | "wide" | "full";
};

const widthClasses = {
  narrow: "max-w-4xl",
  wide: "max-w-[82rem]",
  full: "max-w-none",
} as const;

export function ContentContainer({
  contentWidth = "wide",
  className,
  ...props
}: ContentContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 lg:px-12 ${widthClasses[contentWidth]} ${className ?? ""}`}
      {...props}
    />
  );
}
