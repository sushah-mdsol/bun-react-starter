import { createContext, useCallback, useContext, useRef, useState } from "react";
import type { ReactNode } from "react";

export type ToastOptions = { tone?: "info" | "error"; durationMs?: number };

type ToastItem = { id: number; message: string; tone: "info" | "error" };

type ToastApi = { show: (message: string, options?: ToastOptions) => void };

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const recent = useRef(new Set<string>());

  const show = useCallback((message: string, options: ToastOptions = {}) => {
    if (recent.current.has(message)) return;
    const durationMs = options.durationMs ?? 4000;
    const id = nextId.current++;
    recent.current.add(message);
    setToasts((current) => [...current, { id, message, tone: options.tone ?? "info" }]);
    setTimeout(() => {
      recent.current.delete(message);
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, durationMs);
  }, []);

  return (
    <ToastContext value={{ show }}>
      {children}
      <div className="nb-toasts" role="status">
        {toasts.map((toast) => (
          <div key={toast.id} className="nb-toast" data-tone={toast.tone}>
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext>
  );
}

export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast must be used inside ToastProvider");
  return api;
}
