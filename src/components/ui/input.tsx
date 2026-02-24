"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* ─── Shared field styles ─── */

const fieldStyles = [
  "w-full rounded-lg bg-bg-surface border border-border-default",
  "px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted",
  "transition-colors duration-200",
  "focus:border-emerald focus:ring-1 focus:ring-emerald/40 focus:outline-none",
  "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

/* ─── Input ─── */

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label rendered above the input */
  label?: string;
  /** Error message rendered below the input */
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, type = "text", ...props }, ref) => {
    const inputId = id ?? React.useId();

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-text-secondary"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={cn(
            fieldStyles,
            "h-10",
            error && "border-red-500/60 focus:border-red-500 focus:ring-red-500/30",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p
            id={`${inputId}-error`}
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
Input.displayName = "Input";

/* ─── Textarea ─── */

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Label rendered above the textarea */
  label?: string;
  /** Error message rendered below the textarea */
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, rows = 4, ...props }, ref) => {
    const textareaId = id ?? React.useId();

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-text-secondary"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={cn(
            fieldStyles,
            "min-h-[80px] resize-y",
            error && "border-red-500/60 focus:border-red-500 focus:ring-red-500/30",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          {...props}
        />
        {error && (
          <p
            id={`${textareaId}-error`}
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
Textarea.displayName = "Textarea";

export { Input, Textarea };
