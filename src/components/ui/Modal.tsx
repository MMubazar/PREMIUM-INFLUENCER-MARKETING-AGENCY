"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useFocusTrap, useScrollLock } from "@/lib/hooks";

export function Modal({
  open,
  onClose,
  labelledBy,
  children,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const panel = useRef<HTMLDivElement>(null);
  useScrollLock(open);
  useFocusTrap(panel, open, onClose);

  useEffect(() => { if (!open) return; }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
          <motion.button
            type="button"
            aria-label="Close"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 cursor-default bg-black/80 backdrop-blur-[6px]"
            data-cursor="close"
          />
          <motion.div
            ref={panel}
            initial={{ y: 48, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 28, opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 max-h-[92vh] w-full overflow-y-auto overscroll-contain bg-[var(--panel)] ${className}`}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function CloseButton({ onClick, label = "Close" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      data-cursor="close"
      className="group grid size-12 shrink-0 place-items-center rounded-full border border-[var(--rule-strong)] transition-colors duration-400 hover:border-[var(--signal)] hover:bg-[var(--signal)]"
    >
      <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-500 ease-[var(--ease)] group-hover:rotate-90" aria-hidden>
        <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </button>
  );
}
