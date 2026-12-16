import { createContext, useContext } from "react";
import type { ReactNode } from "react";

type TabsContextValue = { value: string; onValueChange: (value: string) => void };

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) throw new Error("Tabs components must be used inside Tabs");
  return context;
}

export function Tabs({
  value,
  onValueChange,
  children,
}: TabsContextValue & { children: ReactNode }) {
  return <TabsContext value={{ value, onValueChange }}>{children}</TabsContext>;
}

export function TabsList({ children }: { children: ReactNode }) {
  return (
    <div className="nb-tabs-list" role="tablist">
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs();
  return (
    <button
      type="button"
      role="tab"
      className="nb-tab"
      aria-selected={tabs.value === value}
      onClick={() => tabs.onValueChange(value)}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs();
  return tabs.value === value ? <div role="tabpanel">{children}</div> : null;
}
