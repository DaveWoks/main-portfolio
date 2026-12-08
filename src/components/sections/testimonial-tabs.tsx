"use client"

import { useRef, useState } from "react"
import type { KeyboardEvent } from "react"

import { cn } from "@/lib/utils"
import { testimonials } from "@/lib/testimonials"

export function TestimonialTabs() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const activeTestimonial = testimonials[activeIndex]

  function focusTab(index: number) {
    const wrappedIndex = (index + testimonials.length) % testimonials.length
    setActiveIndex(wrappedIndex)
    tabRefs.current[wrappedIndex]?.focus()
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      focusTab(activeIndex + 1)
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      focusTab(activeIndex - 1)
    }
  }

  return (
    <div>
      <div role="tablist" aria-label="Clients" className="flex flex-wrap gap-x-8 gap-y-2">
        {testimonials.map((testimonial, index) => {
          const isActive = index === activeIndex

          return (
            <button
              key={testimonial.company}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`testimonial-tab-${index}`}
              aria-selected={isActive}
              aria-controls="testimonial-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={handleTabKeyDown}
              className={cn(
                "h-10 border-b text-sm font-semibold uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none",
                isActive
                  ? "border-content-primary text-content-primary"
                  : "border-line text-content-muted opacity-60 hover:text-content-secondary hover:opacity-100",
              )}
            >
              {testimonial.company}
            </button>
          )
        })}
      </div>

      <figure
        key={activeTestimonial.company}
        id="testimonial-panel"
        role="tabpanel"
        aria-labelledby={`testimonial-tab-${activeIndex}`}
        className="mt-12 animate-in fade-in duration-300 motion-reduce:animate-none"
      >
        <blockquote className="text-2xl font-medium leading-snug tracking-tight text-content-primary sm:text-3xl">
          &ldquo;{activeTestimonial.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-8 text-base">
          <span className="block font-medium text-content-primary">{activeTestimonial.name}</span>
          <span className="mt-1 block text-content-muted">
            {activeTestimonial.role}, {activeTestimonial.company}
          </span>
        </figcaption>
      </figure>
    </div>
  )
}
