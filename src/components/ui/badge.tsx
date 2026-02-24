import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  [
    "inline-flex items-center rounded-full px-2.5 py-0.5",
    "text-[11px] font-semibold uppercase tracking-wider leading-tight",
    "transition-colors duration-200",
  ],
  {
    variants: {
      variant: {
        default: "bg-emerald-glow text-emerald-light border border-emerald-dark/40",
        gold: "bg-gold-muted text-gold border border-gold/20",
        outline:
          "bg-transparent text-text-secondary border border-border-default",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
