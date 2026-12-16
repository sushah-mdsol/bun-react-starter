import type { MouseEvent, ReactNode } from "react";
import { Spinner } from "./Spinner.tsx";

export type ButtonProps = {
  variant?: "solid" | "outline" | "danger" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
};

export function Button({
  variant = "solid",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`nb-btn nb-btn-${variant} ${size === "sm" ? "nb-btn-sm" : ""}`}
      disabled={disabled}
      aria-busy={loading}
      onClick={onClick}
    >
      {loading ? <Spinner size="sm" /> : null}
      {children}
    </button>
  );
}
