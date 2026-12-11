"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { Check } from "lucide-react";

interface ToastContextValue {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3400);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-fade-up px-4 w-full max-w-sm"
        >
          <div className="flex items-center gap-3 rounded-full border border-blush bg-charcoal px-5 py-3 text-xs tracking-wide text-white shadow-lg">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose/20 text-blush">
              <Check className="h-3.5 w-3.5" />
            </span>
            <p className="leading-snug">{toastMessage}</p>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast debe utilizarse dentro de ToastProvider");
  }
  return context;
}
