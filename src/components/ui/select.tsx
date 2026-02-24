"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  /** Value submitted with the form */
  value: string;
  /** Text displayed in the dropdown */
  label: string;
  /** Disable this specific option */
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  /** Array of options to render */
  options: SelectOption[];
  /** Optional placeholder shown as the first disabled option */
  placeholder?: string;
  /** Label rendered above the select */
  label?: string;
  /** Error message rendered below the select */
  error?: string;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, placeholder, label, error, id, ...props }, ref) => {
    const selectId = id ?? React.useId();

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="text-sm font-medium text-text-secondary"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              "w-full appearance-none rounded-lg bg-bg-surface border border-border-default",
              "h-10 px-4 pr-10 text-sm text-text-primary",
              "transition-colors duration-200",
              "focus:border-emerald focus:ring-1 focus:ring-emerald/40 focus:outline-none",
              "disabled:cursor-not-allowed disabled:opacity-50",
              error &&
                "border-red-500/60 focus:border-red-500 focus:ring-red-500/30",
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${selectId}-error` : undefined}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                disabled={opt.disabled}
              >
                {opt.label}
              </option>
            ))}
          </select>

          {/* Chevron indicator */}
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-text-muted">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        {error && (
          <p
            id={`${selectId}-error`}
            className="text-xs text-red-400"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);
Select.displayName = "Select";

export { Select };
