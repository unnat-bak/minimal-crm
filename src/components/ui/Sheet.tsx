"use client";

import { useEffect, useState, type ReactNode } from "react";
import { PANEL_DURATION_MS } from "@/lib/motion";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  onExited?: () => void;
  children: ReactNode;
}

export function Sheet({ open, onClose, onExited, children }: SheetProps) {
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
      const timer = window.setTimeout(() => {
        setMounted(false);
        onExited?.();
      }, PANEL_DURATION_MS);
      return () => clearTimeout(timer);
    }
  }, [visible, mounted, open, onExited]);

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
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close panel"
        onClick={onClose}
        className="absolute inset-0 motion-reduce:transition-none"
        style={{
          backgroundColor: "var(--overlay)",
          opacity: visible ? 1 : 0,
          transition: `opacity ${PANEL_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      />
      <div
        className="relative z-10 flex h-full w-full max-w-full flex-col overflow-hidden bg-background shadow-xl motion-reduce:transition-none md:max-w-[720px]"
        style={{
          transform: visible ? "translateX(0)" : "translateX(100%)",
          transition: `transform ${PANEL_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
