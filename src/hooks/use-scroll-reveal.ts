"use client"

import { useEffect, useRef, useState } from "react"

// Reveal once a section is 10 percent of the viewport above the bottom edge.
const revealRootMargin = "0px 0px -10% 0px"

export function useScrollReveal<ElementType extends HTMLElement>() {
  const elementRef = useRef<ElementType>(null)
  const [isRevealed, setIsRevealed] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isAboveViewport = entry.boundingClientRect.top < 0
        if (entry.isIntersecting || isAboveViewport) {
          setIsRevealed(true)
          observer.disconnect()
        }
      },
      { rootMargin: revealRootMargin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return { elementRef, isRevealed }
}
