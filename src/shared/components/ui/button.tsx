"use client";

import MuiButton from "@mui/material/Button";
import Link from "next/link";
import type {
  ComponentProps,
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "outline" | "ghost" | "accent";

type ButtonSharedProps = {
  children: ReactNode;
  className?: string;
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
} as const;

export function Button(props: ButtonProps) {
  if ("href" in props) {
    const { variant = "primary", ...linkProps } = props;
    return (
      <MuiButton component={Link} {...buttonVariants[variant]} {...linkProps} />
    );
  }

  const { variant = "primary", type = "button", ...buttonProps } = props;
  return (
    <MuiButton type={type} {...buttonVariants[variant]} {...buttonProps} />
  );
}
