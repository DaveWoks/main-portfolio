"use client"

import type { PointerEvent } from "react"

const maxShiftInPixels = 8

export function usePointerShift() {
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") {
      return
    }

    const card = event.currentTarget
    const bounds = card.getBoundingClientRect()
    const horizontalPosition = (event.clientX - bounds.left) / bounds.width - 0.5
    const verticalPosition = (event.clientY - bounds.top) / bounds.height - 0.5

    card.style.setProperty("--shift-x", `${horizontalPosition * 2 * maxShiftInPixels}px`)
    card.style.setProperty("--shift-y", `${verticalPosition * 2 * maxShiftInPixels}px`)
  }

  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    const card = event.currentTarget

    card.style.removeProperty("--shift-x")
    card.style.removeProperty("--shift-y")
  }

  return { handlePointerMove, handlePointerLeave }
}
