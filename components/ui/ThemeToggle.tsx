"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const isLight = () => document.documentElement.classList.contains("light");

export function toggleTheme() {
  const next = !isLight();
  document.documentElement.classList.toggle("light", next);
  try {
    localStorage.setItem("theme", next ? "light" : "dark");
  } catch {}
  listeners.forEach((l) => l());
}

export function useIsLight() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    isLight,
    () => false,
  );
}

export function ThemeToggle() {
  const light = useIsLight();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={light ? "Switch to dark theme" : "Switch to high-contrast light theme"}
      aria-pressed={light}
      className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-text"
    >
      {light ? <Moon className="size-4" aria-hidden /> : <Sun className="size-4" aria-hidden />}
    </button>
  );
}
