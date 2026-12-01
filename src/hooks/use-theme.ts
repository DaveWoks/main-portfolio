"use client"

import { useSyncExternalStore } from "react"

import { themeStorageKey, type Theme } from "@/lib/theme"

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getCurrentTheme(): Theme {
  if (document.documentElement.dataset.theme === "light") {
    return "light"
  }

  return "dark"
}

function getServerTheme(): Theme {
  return "dark"
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getCurrentTheme, getServerTheme)

  function toggleTheme() {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark"

    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem(themeStorageKey, nextTheme)
    listeners.forEach((listener) => listener())
  }

  return { theme, toggleTheme }
}
