"use client"

import { useEffect, useRef, useState } from "react"

export function useTestimonialRotation(testimonialCount: number) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.4 },
    )
    observer.observe(container)

    return () => observer.disconnect()
  }, [])

  function showNextTestimonial() {
    setActiveIndex((currentIndex) => (currentIndex + 1) % testimonialCount)
  }

  return {
    activeIndex,
    selectTestimonial: setActiveIndex,
    showNextTestimonial,
    isInView,
    containerRef,
  }
}
