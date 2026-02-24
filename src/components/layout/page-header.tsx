import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionLabel, SectionHeading, SectionSubheading } from "@/components/ui/heading";

/* ─── Types ─── */

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Small label with emerald dot indicator */
  label: string;
  /** Primary heading text */
  heading: string;
  /** Optional descriptive subheading */
  subheading?: string;
  /** Breadcrumb trail items. The last item is treated as the current page. */
  breadcrumbs?: BreadcrumbItem[];
}

/* ─── Page Header ─── */

export function PageHeader({
  label,
  heading,
  subheading,
  breadcrumbs,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden py-20 sm:py-24 lg:py-28",
        className
      )}
      {...props}
    >
      {/* Subtle radial glow background */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-glow opacity-60 blur-3xl" />
      </div>

      <div className="container-default relative z-10">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs text-text-muted sm:text-sm">
              {breadcrumbs.map((item, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={item.label} className="flex items-center gap-1.5">
                    {index > 0 && (
                      <ChevronRight
                        className="h-3 w-3 text-text-muted/60"
                        aria-hidden="true"
                      />
                    )}
                    {isLast || !item.href ? (
                      <span
                        className={cn(
                          isLast ? "text-text-secondary" : "text-text-muted"
                        )}
                        aria-current={isLast ? "page" : undefined}
                      >
                        {item.label}
                      </span>
                    ) : (
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-text-secondary"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {/* Label */}
        <SectionLabel className="mb-4">{label}</SectionLabel>

        {/* Heading */}
        <SectionHeading as="h1" className="mb-4 max-w-3xl">
          {heading}
        </SectionHeading>

        {/* Subheading */}
        {subheading && (
          <SectionSubheading className="max-w-2xl">
            {subheading}
          </SectionSubheading>
        )}
      </div>
    </section>
  );
}
