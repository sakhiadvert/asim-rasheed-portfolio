"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type ResolvedTheme = "light" | "dark";

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getStoredOverride(): ResolvedTheme | null {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem("color-scheme");
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function getResolvedSnapshot(): ResolvedTheme {
  return getStoredOverride() ?? getSystemTheme();
}

function subscribeTheme(callback: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const handleStorage = (e: StorageEvent) => {
    if (e.key === "color-scheme") {
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) {
        meta.setAttribute("content", getStoredOverride() ?? "light dark");
      }
      callback();
    }
  };
  const handleCustom = () => callback();

  mq.addEventListener("change", callback);
  window.addEventListener("storage", handleStorage);
  window.addEventListener("ar-theme-change", handleCustom);

  return () => {
    mq.removeEventListener("change", callback);
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("ar-theme-change", handleCustom);
  };
}

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const resolved = useSyncExternalStore(
    subscribeTheme,
    getResolvedSnapshot,
    () => "light" as ResolvedTheme
  );

  const toggleTheme = useCallback(() => {
    const currentResolved = getResolvedSnapshot();
    const target: ResolvedTheme = currentResolved === "dark" ? "light" : "dark";
    const sys = getSystemTheme();
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (target === sys) {
        localStorage.removeItem("color-scheme");
        if (meta) meta.setAttribute("content", "light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        if (meta) meta.setAttribute("content", target);
      }
    } catch {
      if (meta) meta.setAttribute("content", target);
    }

    window.dispatchEvent(new Event("ar-theme-change"));
  }, []);

  const label =
    resolved === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-xs transition-colors hover:border-[#FF5500] hover:text-[#FF5500] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
    >
      {mounted ? (
        <AnimatePresence mode="wait" initial={false}>
          {resolved === "dark" ? (
            <motion.span
              key="sun"
              initial={{ rotate: -60, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 60, scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ rotate: 60, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -60, scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Moon className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      ) : (
        <Sun className="h-4 w-4 opacity-0" aria-hidden="true" />
      )}
    </button>
  );
}
