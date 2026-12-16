import { useEffect } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";

export type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  container?: HTMLElement | null;
};

export function Dialog({ open, onOpenChange, title, children, footer, container }: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return createPortal(
    <div className="nb-backdrop">
      <div className="nb-dialog" role="dialog" aria-modal="true" aria-label={title}>
        <h2>{title}</h2>
        {children}
        {footer ? <div className="nb-dialog-footer">{footer}</div> : null}
      </div>
    </div>,
    container ?? document.body,
  );
}
