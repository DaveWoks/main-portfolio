"use client"

import { useSyncExternalStore } from "react"

import { audiences, type Audience } from "@/lib/audiences"

const storageKey = "portfolio-audience"
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getStoredAudience() {
  return window.sessionStorage.getItem(storageKey)
}

function getServerAudience() {
  return null
}

export function useAudience() {
  const storedValue = useSyncExternalStore(
    subscribe,
    getStoredAudience,
    getServerAudience
  )
  const audience: Audience | null =
    audiences.find((item) => item === storedValue) ?? null

  function selectAudience(nextAudience: Audience) {
    window.sessionStorage.setItem(storageKey, nextAudience)
    listeners.forEach((listener) => listener())
  }

  return { audience, selectAudience }
}
