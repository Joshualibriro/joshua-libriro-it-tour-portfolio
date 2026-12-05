"use client";

import { useEffect } from "react";
import TerminalWindow from "@/components/ui/TerminalWindow/TerminalWindow";

// Backdrop + terminal window used by every modal. Closes on Escape or backdrop click.
export default function ModalShell({ title, tone, onClose, className = "max-w-2xl", bodyClassName, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] bg-term-void/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`w-full ${className} crt-on`}
        onClick={(e) => e.stopPropagation()}
      >
        <TerminalWindow
          title={title}
          tone={tone}
          bodyClassName={bodyClassName}
          className="max-h-[88vh] overflow-y-auto"
          actions={
            <button
              onClick={onClose}
              className="px-1.5 text-term-red hover:bg-term-red hover:text-term-void"
              aria-label="Close"
            >
              [x]
            </button>
          }
        >
          {children}
        </TerminalWindow>
      </div>
    </div>
  );
}
