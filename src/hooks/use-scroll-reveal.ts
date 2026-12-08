"use client"

import { useEffect, useRef, useState } from "react"

import { reverseRevealsOnScrollUp } from "@/lib/motion"

// Content counts as in view once it passes 10 percent above the bottom edge of the viewport.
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
        const isInView = entry.isIntersecting || isAboveViewport

        if (reverseRevealsOnScrollUp) {
          // Content hides again when scrolling back up moves it below the viewport.
          setIsRevealed(isInView)
        } else if (isInView) {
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
