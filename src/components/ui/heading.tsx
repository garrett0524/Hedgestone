import * as React from "react";
import { cn } from "@/lib/utils";

/* ─── Section Label ───
   Small emerald uppercase text with a dot indicator.
   Example: "  Our Services"
*/

export interface SectionLabelProps
  extends React.HTMLAttributes<HTMLParagraphElement> {}

const SectionLabel = React.forwardRef<HTMLParagraphElement, SectionLabelProps>(
  ({ className, children, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(
        "flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-light",
        className
      )}
      {...props}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald" />
      {children}
    </p>
  )
);
SectionLabel.displayName = "SectionLabel";

/* ─── Section Heading ───
   Large serif heading for section titles.
*/

export interface SectionHeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4";
}

const SectionHeading = React.forwardRef<
  HTMLHeadingElement,
  SectionHeadingProps
>(({ className, as: Tag = "h2", ...props }, ref) => (
  <Tag
    ref={ref}
    className={cn(
      "font-display text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl",
      className
    )}
    {...props}
  />
));
SectionHeading.displayName = "SectionHeading";

/* ─── Section Subheading ───
   Muted body text for section descriptions.
*/

export interface SectionSubheadingProps
  extends React.HTMLAttributes<HTMLParagraphElement> {}

const SectionSubheading = React.forwardRef<
  HTMLParagraphElement,
  SectionSubheadingProps
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      "max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg",
      className
    )}
    {...props}
  />
));
SectionSubheading.displayName = "SectionSubheading";

/* ─── Display Heading ───
   Hero-sized heading for above-the-fold hero sections.
*/

export interface DisplayHeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2";
}

const DisplayHeading = React.forwardRef<
  HTMLHeadingElement,
  DisplayHeadingProps
>(({ className, as: Tag = "h1", ...props }, ref) => (
  <Tag
    ref={ref}
    className={cn(
      "font-display text-4xl font-bold leading-[1.1] tracking-tight text-text-primary sm:text-5xl md:text-6xl lg:text-7xl",
      className
    )}
    {...props}
  />
));
DisplayHeading.displayName = "DisplayHeading";

export { SectionLabel, SectionHeading, SectionSubheading, DisplayHeading };
