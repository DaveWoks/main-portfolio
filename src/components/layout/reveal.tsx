"use client"

import type { ReactNode } from "react"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

type RevealEffect = "rise" | "card"

type RevealProps = {
  children: ReactNode
  className?: string
  // Leave out to animate only the children that carry their own reveal classes, such as RevealText.
  effect?: RevealEffect
}

const effectClassNames: Record<RevealEffect, string> = {
  rise: "reveal-rise",
  card: "reveal-card",
}

export function Reveal({ children, className, effect }: RevealProps) {
  const { elementRef, isRevealed } = useScrollReveal<HTMLDivElement>()

  // The outer element stays still so the observer measures a fixed position.
  return (
    <div ref={elementRef} data-revealed={isRevealed} className={className}>
      {effect ? <div className={effectClassNames[effect]}>{children}</div> : children}
    </div>
  )
}
