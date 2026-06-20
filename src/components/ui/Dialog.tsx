"use client";

import { useEffect, useState, type ReactNode } from "react";
import { PANEL_DURATION_MS } from "@/lib/motion";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Dialog({ open, onClose, title, children }: DialogProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      return () => cancelAnimationFrame(frame);
    }
    setVisible(false);
  }, [open]);

  useEffect(() => {
    if (!visible && mounted && !open) {
      const timer = window.setTimeout(() => setMounted(false), PANEL_DURATION_MS);
      return () => clearTimeout(timer);
    }
  }, [visible, mounted, open]);

  useEffect(() => {
    if (!mounted) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-0 pt-0 sm:items-start sm:px-4 sm:pt-[12vh]">
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 motion-reduce:transition-none"
        style={{
          backgroundColor: "var(--overlay)",
          opacity: visible ? 1 : 0,
          transition: `opacity ${PANEL_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-xl border border-border bg-background shadow-xl motion-reduce:transition-none sm:max-h-none sm:max-w-lg sm:rounded-xl"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0) scale(1)" : "translateY(8px) scale(0.98)",
          transition: `opacity ${PANEL_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${PANEL_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      >
        <div className="border-b border-border px-5 py-4">
          <h2 id="dialog-title" className="text-base font-semibold text-foreground">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </div>
  );
}
