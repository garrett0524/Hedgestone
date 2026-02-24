"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "rounded-lg font-medium transition-all duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald",
    "disabled:pointer-events-none disabled:opacity-50",
    "cursor-pointer select-none",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-emerald text-white",
          "hover:bg-emerald-light",
          "active:bg-emerald-dark",
          "shadow-md shadow-emerald-glow",
          "hover:shadow-lg hover:shadow-emerald-glow",
        ],
        secondary: [
          "border border-border-default bg-transparent text-text-primary",
          "hover:border-border-accent hover:bg-emerald-subtle",
          "active:bg-emerald-glow",
        ],
        ghost: [
          "bg-transparent text-text-secondary",
          "hover:text-text-primary hover:bg-bg-surface",
          "active:bg-bg-muted",
        ],
        gold: [
          "border border-gold/30 bg-transparent text-gold",
          "hover:bg-gold-muted hover:border-gold/50",
          "active:bg-gold-muted",
        ],
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-md",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render as a child element (e.g. wrap an anchor tag). When true, props are passed to the single child. */
  asChild?: boolean;
  /** Icon element rendered before the label */
  leftIcon?: React.ReactNode;
  /** Icon element rendered after the label */
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref
  ) => {
    const classes = cn(buttonVariants({ variant, size }), className);

    /* ── asChild: clone props onto a single child element ── */
    if (asChild) {
      const child = React.Children.only(children) as React.ReactElement<
        Record<string, unknown>
      >;
      return React.cloneElement(child, {
        ...props,
        className: cn(
          classes,
          (child.props as { className?: string }).className
        ),
        ref,
        children: (
          <>
            {leftIcon && (
              <span className="inline-flex shrink-0">{leftIcon}</span>
            )}
            {(child.props as { children?: React.ReactNode }).children}
            {rightIcon && (
              <span className="inline-flex shrink-0">{rightIcon}</span>
            )}
          </>
        ),
      } as Record<string, unknown>);
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {leftIcon && (
          <span className="inline-flex shrink-0">{leftIcon}</span>
        )}
        {children}
        {rightIcon && (
          <span className="inline-flex shrink-0">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
