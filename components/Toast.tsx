"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

interface ToastValue {
  notify: (message: string) => void;
}

const ToastContext = createContext<ToastValue>({ notify: () => {} });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((msg: string) => {
    setMessage(msg);
    setVisible(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(false), 2100);
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed bottom-24 left-1/2 z-[80] w-full max-w-[430px] -translate-x-1/2 px-6 transition-all duration-300 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto w-fit max-w-full rounded-full border border-lamp/30 bg-[#1D2330]/95 px-4 py-2.5 text-[12.5px] font-medium text-cream shadow-lift backdrop-blur">
          {message}
        </div>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
