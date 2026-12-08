import Link from "next/link"

import { Container } from "@/components/layout/container"
import { TestimonialTabs } from "@/components/sections/testimonial-tabs"
import { Button } from "@/components/ui/button"
import { contactEmailHref } from "@/lib/contact"

export function Testimonial() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-y border-line py-20 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
              Testimonials
            </p>
            <h2
              id="testimonials-heading"
              className="mt-6 text-4xl font-medium tracking-tight text-content-primary sm:text-5xl"
            >
              Proof, by example.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-content-secondary">
              Founders on what it is like to build a product together, from the first idea to
              launch.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button
                asChild
                className="h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <a href={contactEmailHref}>Let&apos;s talk</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-10 rounded-xl border-line bg-transparent px-4 text-content-secondary hover:bg-transparent hover:text-content-primary"
              >
                <Link href="/work">View my work</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <TestimonialTabs />
          </div>
        </div>
      </Container>
    </section>
  )
}
