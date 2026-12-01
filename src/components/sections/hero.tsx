import Link from "next/link"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { contactEmailHref } from "@/lib/contact"

export function Hero() {
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
            Senior Product Designer
          </p>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Complex businesses, made simple to use.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
            I&apos;m Dave Woks, a senior product designer. For over five years I&apos;ve
            been the only designer in the room, working with founders and engineers
            to turn messy operations in commerce, legal and digital identity into
            products people understand from day one.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <Link href="/work">View my Work</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-10 rounded-xl border-line bg-transparent px-4 text-content-secondary hover:bg-transparent hover:text-content-primary"
            >
              <a href={contactEmailHref}>Let&apos;s Talk</a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
