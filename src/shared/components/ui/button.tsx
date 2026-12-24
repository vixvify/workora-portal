"use client";

import MuiButton from "@mui/material/Button";
import Link from "next/link";
import type {
  ComponentProps,
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "outline" | "ghost" | "accent" | "danger";
type ButtonSize = "medium" | "small";

type ButtonSharedProps = {
  children: ReactNode;
  className?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

type NativeButtonProps = ButtonSharedProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof ButtonSharedProps | "color">;

type LinkButtonProps = ButtonSharedProps &
  Omit<
    ComponentProps<typeof Link>,
    keyof ButtonSharedProps | "color" | "href"
  > & {
    href: string;
  };
type ButtonProps = NativeButtonProps | LinkButtonProps;

const buttonVariants = {
  primary: { color: "primary", variant: "contained" },
  outline: { color: "primary", variant: "outlined" },
  ghost: { color: "primary", variant: "text" },
  accent: { color: "secondary", variant: "contained" },
  danger: { color: "error", variant: "contained" },
} as const;

export function Button(props: ButtonProps) {
  if ("href" in props) {
    const { variant = "primary", size = "medium", ...linkProps } = props;
    return (
      <MuiButton
        component={Link}
        size={size}
        {...buttonVariants[variant]}
        {...linkProps}
      />
    );
  }

  const {
    variant = "primary",
    size = "medium",
    type = "button",
    ...buttonProps
  } = props;
  return (
    <MuiButton
      type={type}
      size={size}
      {...buttonVariants[variant]}
      {...buttonProps}
    />
  );
}
