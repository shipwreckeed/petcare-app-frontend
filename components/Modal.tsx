"use client";
import { useEffect, type ReactNode } from "react";

export default function Modal({ open, onClose, title, titleId, children }: { open: boolean; onClose: () => void; title: string; titleId: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="modal open" role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog">
        <header>
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="close" aria-label="Cerrar" onClick={onClose} style={{ background: "none", border: 0, cursor: "pointer" }}>×</button>
        </header>
        {children}
      </div>
    </div>
  );
}
