import * as React from "react";
import { cn } from "@/lib/utils";

const containerMap = {
  default: "container-default",
  wide: "container-wide",
  none: "",
} as const;

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Which container width to apply */
  container?: keyof typeof containerMap;
  /** Anchor id for in-page navigation */
  id?: string;
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, container = "default", children, id, ...props }, ref) => (
    <section
      ref={ref}
      id={id}
      className={cn("py-28", className)}
      {...props}
    >
      {container === "none" ? (
        children
      ) : (
        <div className={containerMap[container]}>{children}</div>
      )}
    </section>
  )
);
Section.displayName = "Section";

export { Section };
