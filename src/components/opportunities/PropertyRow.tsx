"use client";

import { forwardRef, useEffect, useRef, type ReactNode } from "react";

interface PropertyRowProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  onClick?: () => void;
  isEditing?: boolean;
}

export function PropertyRow({
  icon,
  label,
  children,
  onClick,
  isEditing,
}: PropertyRowProps) {
  return (
    <div className="flex flex-col gap-2.5 border-b border-border py-2.5 last:border-b-0 sm:min-h-[36px] sm:flex-row sm:items-start sm:gap-3">
      <div className="flex w-full shrink-0 items-center gap-2 text-sm text-muted sm:w-[140px]">
        <span className="text-muted-foreground">{icon}</span>
        {label}
      </div>
      <div
        className={`flex-1 text-sm ${onClick && !isEditing ? "cursor-text rounded-md transition-colors hover:bg-surface-muted/60" : ""}`}
        onClick={onClick}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        role={onClick && !isEditing ? "button" : undefined}
        tabIndex={onClick && !isEditing ? 0 : undefined}
      >
        {children}
      </div>
    </div>
  );
}

export const PropertyInput = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function PropertyInput({ className = "", ...props }, ref) {
  return (
    <input
      ref={ref}
      className={`w-full rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground focus:border-foreground/30 focus:outline-none focus:ring-1 focus:ring-foreground/20 ${className}`}
      {...props}
    />
  );
});

export const PropertyTextarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function PropertyTextarea({ className = "", ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={`w-full resize-none rounded-md border border-border bg-background px-2 py-1.5 text-sm text-foreground focus:border-foreground/30 focus:outline-none focus:ring-1 focus:ring-foreground/20 ${className}`}
      {...props}
    />
  );
});

export function useAutoFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return ref;
}

export function StatusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle
        cx="7"
        cy="7"
        r="5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

export function PersonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M2.5 12.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect
        x="2"
        y="3"
        width="10"
        height="9"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M2 6h10M5 1.5V4M9 1.5V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function PaperclipIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M8.5 2.5l-4 4a2 2 0 102.8 2.8l4.5-4.5a3 3 0 00-4.2-4.2l-5 5a4.5 4.5 0 006.4 6.4l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DocumentIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M4 2.5h4l3 3v6.5H4V2.5z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M8 2.5v3h3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
