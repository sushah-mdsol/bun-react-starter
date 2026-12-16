import type { ReactNode } from "react";
import "./theme.css";

export type NimbusTheme = "light" | "dark" | "auto";

export function NimbusProvider({
  theme = "auto",
  children,
}: {
  theme?: NimbusTheme;
  children: ReactNode;
}) {
  return (
    <div className="nb-root" data-theme={theme}>
      {children}
    </div>
  );
}

export function PageHeader({ title }: { title: string }) {
  return <header className="nb-header">{title}</header>;
}
