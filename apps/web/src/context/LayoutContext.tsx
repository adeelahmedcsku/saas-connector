import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type LayoutCtx = {
  sidebarCollapsed: boolean;          // desktop collapse
  setSidebarCollapsed: (v: boolean) => void;
  mobileSidebarOpen: boolean;         // mobile drawer
  setMobileSidebarOpen: (v: boolean) => void;
  toggleSidebar: () => void;          // context-aware (mobile vs desktop)
  darkMode: boolean;
  toggleDarkMode: () => void;
};

const Ctx = createContext<LayoutCtx | null>(null);

function useLocalStorageBoolean(key: string, initial: boolean) {
  const [value, setValue] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? initial : JSON.parse(raw);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  return [value, setValue] as const;
}

export const LayoutProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorageBoolean("sidebarCollapsed", false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useLocalStorageBoolean("darkMode", false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  // Close mobile drawer on Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileSidebarOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo<LayoutCtx>(() => ({
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    toggleSidebar: () => {
      // If on small screens, toggle the mobile drawer; otherwise collapse/expand the desktop sidebar
      if (window.matchMedia("(max-width: 1279px)").matches) {
        setMobileSidebarOpen(v => !v);
      } else {
        setSidebarCollapsed(v => !v);
      }
    },
    darkMode,
    toggleDarkMode: () => setDarkMode(v => !v),
  }), [sidebarCollapsed, mobileSidebarOpen, darkMode]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export function useLayout() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLayout must be used within <LayoutProvider>");
  return ctx;
}
