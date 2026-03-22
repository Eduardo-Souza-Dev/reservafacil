"use client";

import { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "info" | "error";
  duration?: number;
  onClose?: () => void;
}

export default function Toast({ message, type = "success", duration = 4000, onClose }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  const colors = {
    success: "bg-[#1275E2] text-white",
    info: "bg-[#1275E2] text-white",
    error: "bg-red-600 text-white",
  };

  const icons = {
    success: "check_circle",
    info: "info",
    error: "error",
  };

  return (
    <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[9998] flex items-center gap-3 px-6 py-3.5 rounded-full shadow-xl animate-slide-down ${colors[type]}`}>
      <span className="material-symbols-outlined text-[#5F78A3]"
        style={{ fontVariationSettings: "'FILL' 1" }}>
        {icons[type]}
      </span>
      <span className="text-sm font-semibold tracking-wide whitespace-nowrap">{message}</span>
      <button onClick={() => { setVisible(false); onClose?.(); }} className="ml-2 opacity-70 hover:opacity-100">
        <span className="material-symbols-outlined text-sm">close</span>
      </button>
    </div>
  );
}

