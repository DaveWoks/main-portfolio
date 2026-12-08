"use client"

import type { ReactNode } from "react"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
}

export function Reveal({ children }: RevealProps) {
  const { elementRef, isRevealed } = useScrollReveal<HTMLDivElement>()

  return (
    <div
      ref={elementRef}
      className={cn(
        "transition-[opacity,translate] duration-400 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        isRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
    >
      {children}
    </div>
  )
}
