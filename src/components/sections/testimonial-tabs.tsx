"use client"

import { useRef } from "react"
import type { KeyboardEvent } from "react"

import { useTestimonialRotation } from "@/hooks/use-testimonial-rotation"
import { cn } from "@/lib/utils"
import { testimonials } from "@/lib/testimonials"

const wordRevealDelayMs = 25

export function TestimonialTabs() {
  const { activeIndex, selectTestimonial, showNextTestimonial, isInView, containerRef } =
    useTestimonialRotation(testimonials.length)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const activeTestimonial = testimonials[activeIndex]
  const quoteWords = `“${activeTestimonial.quote}”`.split(" ")

  function focusTab(index: number) {
    const wrappedIndex = (index + testimonials.length) % testimonials.length
    selectTestimonial(wrappedIndex)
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
    <div ref={containerRef} className="group">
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
              onClick={() => selectTestimonial(index)}
              onKeyDown={handleTabKeyDown}
              className={cn(
                "relative h-10 border-b border-line text-sm font-medium uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none",
                isActive
                  ? "text-content-primary"
                  : "text-content-muted opacity-60 hover:text-content-secondary hover:opacity-100",
              )}
            >
              {testimonial.company}
              {isActive && (
                <span
                  key={activeIndex}
                  aria-hidden="true"
                  onAnimationEnd={showNextTestimonial}
                  className={cn(
                    "absolute inset-x-0 -bottom-px h-0.5 origin-left animate-testimonial-progress bg-content-primary group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none",
                    !isInView && "[animation-play-state:paused]",
                  )}
                />
              )}
            </button>
          )
        })}
      </div>

      <figure
        key={activeTestimonial.company}
        id="testimonial-panel"
        role="tabpanel"
        aria-labelledby={`testimonial-tab-${activeIndex}`}
        className="mt-12"
      >
        <blockquote className="text-2xl font-normal leading-snug tracking-tight text-content-primary sm:text-3xl">
          {quoteWords.map((word, index) => (
            <span key={index}>
              <span
                className="inline-block animate-in fade-in-10 slide-in-from-bottom-2 fill-mode-both duration-500 ease-out motion-reduce:animate-none"
                style={{ animationDelay: `${index * wordRevealDelayMs}ms` }}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </blockquote>
        <figcaption className="mt-8 text-base animate-in fade-in fill-mode-both delay-300 duration-500 motion-reduce:animate-none">
          <span className="block text-content-primary">{activeTestimonial.name}</span>
          <span className="mt-1 block text-content-muted">
            {activeTestimonial.role}, {activeTestimonial.company}
          </span>
        </figcaption>
      </figure>
    </div>
  )
}
