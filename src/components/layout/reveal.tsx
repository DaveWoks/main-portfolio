"use client"

import type { ReactNode } from "react"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
  className?: string
}

export function Reveal({ children, className }: RevealProps) {
  const { elementRef, isRevealed } = useScrollReveal<HTMLDivElement>()

  // The outer element stays still so the observer and scroll snapping measure a fixed position.
  return (
    <div ref={elementRef} className={cn("snap-start", className)}>
      <div
        className={cn(
          "transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
          isRevealed ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0",
        )}
      >
        {children}
      </div>
    </div>
  )
}
